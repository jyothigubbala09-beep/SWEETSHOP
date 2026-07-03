import http from "http";
import app from "./src/app.js";

// Helper to print test block headers
function logHeader(text) {
  console.log(`\n--- [TEST] ${text} ---`);
}

// Custom simple HTTP request client using node:http to avoid fetch keep-alive / libuv issues on Windows
function httpFetch(url, options = {}) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const reqOptions = {
      hostname: urlObj.hostname,
      port: urlObj.port,
      path: urlObj.pathname + urlObj.search,
      method: options.method || "GET",
      headers: {
        "Connection": "close",
        ...options.headers
      }
    };

    const req = http.request(reqOptions, (res) => {
      let data = "";
      res.on("data", (chunk) => {
        data += chunk;
      });
      res.on("end", () => {
        resolve({
          status: res.statusCode,
          json: () => {
            try {
              return Promise.resolve(JSON.parse(data));
            } catch (err) {
              return Promise.reject(new Error(`Failed to parse JSON: ${data}`));
            }
          }
        });
      });
    });

    req.on("error", (err) => {
      reject(err);
    });

    if (options.body) {
      req.write(typeof options.body === "string" ? options.body : JSON.stringify(options.body));
    }
    req.end();
  });
}

// Main test execution
async function runTests() {
  // Start server on an ephemeral port to prevent port collision issues
  const server = app.listen(0);
  const port = server.address().port;
  const baseUrl = `http://localhost:${port}`;
  
  console.log(`Test server booted on: ${baseUrl}`);
  
  let passedCount = 0;
  let failedCount = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`✅ PASS: ${message}`);
      passedCount++;
    } else {
      console.error(`❌ FAIL: ${message}`);
      failedCount++;
    }
  }

  try {
    // ----------------------------------------------------
    // Test Case 1: Health Check
    // ----------------------------------------------------
    logHeader("Health Check (GET /api/health)");
    const healthRes = await httpFetch(`${baseUrl}/api/health`);
    const healthData = await healthRes.json();
    assert(healthRes.status === 200, "Health status should be 200");
    assert(healthData.status === "healthy", "Payload status should be 'healthy'");

    // ----------------------------------------------------
    // Test Case 2: Retrieve All Products
    // ----------------------------------------------------
    logHeader("Retrieve All Products (GET /api/products)");
    const prodRes = await httpFetch(`${baseUrl}/api/products`);
    const prodData = await prodRes.json();
    assert(prodRes.status === 200, "Products status should be 200");
    assert(Array.isArray(prodData), "Products data should be an array");
    assert(prodData.length > 0, "Products list should not be empty");
    
    // Save stock level of first product for a later test
    const targetProduct = prodData[0];
    const originalStock = targetProduct.stock;
    console.log(`Product "${targetProduct.name}" (ID: ${targetProduct.id}) original stock: ${originalStock}`);

    // ----------------------------------------------------
    // Test Case 3: Filter Products by Category
    // ----------------------------------------------------
    logHeader("Filter by Category (GET /api/products?category=Gift Boxes)");
    const catRes = await httpFetch(`${baseUrl}/api/products?category=Gift Boxes`);
    const catData = await catRes.json();
    assert(catRes.status === 200, "Category filter status should be 200");
    assert(catData.every(p => p.category === "Gift Boxes"), "All returned products must belong to 'Gift Boxes' category");

    // ----------------------------------------------------
    // Test Case 4: Retrieve Single Product
    // ----------------------------------------------------
    logHeader("Retrieve Single Product (GET /api/products/:id)");
    const singleRes = await httpFetch(`${baseUrl}/api/products/${targetProduct.id}`);
    const singleData = await singleRes.json();
    assert(singleRes.status === 200, "Single product status should be 200");
    assert(singleData.name === targetProduct.name, "Product name should match catalog record");

    logHeader("Retrieve Non-Existent Product (GET /api/products/9999)");
    const nonExistRes = await httpFetch(`${baseUrl}/api/products/9999`);
    const nonExistData = await nonExistRes.json();
    assert(nonExistRes.status === 404, "Invalid product ID must yield 404");
    assert(nonExistData.error === "Not Found", "Error status should be 'Not Found'");

    // ----------------------------------------------------
    // Test Case 4.5: Authenticate Customer User
    // ----------------------------------------------------
    logHeader("Authenticate Customer User (POST /api/auth/login)");
    const loginRes = await httpFetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        emailOrPhone: "customer@manjunathasweets.com",
        password: "customer_pwd_2026"
      })
    });
    const loginData = await loginRes.json();
    assert(loginRes.status === 200, "Login status should be 200");
    assert(loginData.success === true, "Login should succeed");
    const authToken = loginData.token;

    // ----------------------------------------------------
    // Test Case 5: Submit Valid Order & Verify Stock Decrement
    // ----------------------------------------------------
    logHeader("Submit Valid Order (POST /api/orders)");
    const validOrderPayload = {
      customer: {
        name: "Jyothi Prasad",
        email: "jyothi.prasad@example.com",
        phone: "9876543210",
        address: "No. 12, Palace Road, Bengaluru, Karnataka - 560001"
      },
      items: [
        {
          productId: targetProduct.id,
          quantity: 2,
          price: targetProduct.price
        }
      ],
      totalPrice: targetProduct.price * 2
    };

    const orderRes = await httpFetch(`${baseUrl}/api/orders`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${authToken}`
      },
      body: JSON.stringify(validOrderPayload)
    });
    const orderData = await orderRes.json();
    assert(orderRes.status === 201, "Valid order placement should return 201 Created");
    assert(orderData.success === true, "Response payload should indicate success");
    assert(orderData.orderId.startsWith("ORD-"), "Should generate a tracking orderId starting with 'ORD-'");

    // Verify stock is decremented in JSON
    const checkStockRes = await httpFetch(`${baseUrl}/api/products/${targetProduct.id}`);
    const checkStockData = await checkStockRes.json();
    assert(checkStockData.stock === originalStock - 2, "Stock levels should decrement after order completion");

    // ----------------------------------------------------
    // Test Case 6: Schema Request Failures (Zod Checks)
    // ----------------------------------------------------
    logHeader("Submit Invalid Order - Missing fields & Invalid email format");
    const badPayload = {
      customer: {
        name: "J", // too short
        email: "not-an-email", // invalid email
        phone: "123", // invalid phone
        address: "Short" // too short
      },
      items: [], // empty list
      totalPrice: -100 // negative price
    };

    const badRes = await httpFetch(`${baseUrl}/api/orders`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${authToken}`
      },
      body: JSON.stringify(badPayload)
    });
    const badData = await badRes.json();
    assert(badRes.status === 400, "Validation failures should return 400 Bad Request");
    assert(badData.details !== undefined, "Response should contain schema details validation payload");
    console.log("Validation details received:", JSON.stringify(badData.details));

    // ----------------------------------------------------
    // Test Case 7: Price Tempering Guard
    // ----------------------------------------------------
    logHeader("Submit Order with Price Mismatch (Anti-Tempering)");
    const temperedPayload = {
      customer: {
        name: "Jyothi Prasad",
        email: "jyothi.prasad@example.com",
        phone: "9876543210",
        address: "No. 12, Palace Road, Bengaluru, Karnataka - 560001"
      },
      items: [
        {
          productId: targetProduct.id,
          quantity: 1,
          price: 1.99 // altered price
        }
      ],
      totalPrice: 1.99
    };

    const temperedRes = await httpFetch(`${baseUrl}/api/orders`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${authToken}`
      },
      body: JSON.stringify(temperedPayload)
    });
    const temperedData = await temperedRes.json();
    assert(temperedRes.status === 400, "Tempered product prices must trigger 400 Bad Request");
    assert(temperedData.message.includes("Price mismatch"), "Error message should point to price discrepancy");

    // ----------------------------------------------------
    // Test Case 8: Mock Checkout Session Integration
    // ----------------------------------------------------
    logHeader("Generate Secure Checkout Session (POST /api/orders/checkout-session)");
    const checkoutPayload = {
      items: [
        {
          productId: targetProduct.id,
          quantity: 3
        }
      ],
      successUrl: "https://myshop.com/success",
      cancelUrl: "https://myshop.com/cancel"
    };

    const checkoutRes = await httpFetch(`${baseUrl}/api/orders/checkout-session`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${authToken}`
      },
      body: JSON.stringify(checkoutPayload)
    });
    const checkoutData = await checkoutRes.json();
    assert(checkoutRes.status === 200, "Checkout session generation should return 200 OK");
    assert(checkoutData.sessionId.startsWith("cs_test_SMS_"), "Should return stripe mock session ID");
    assert(checkoutData.sessionUrl.includes("checkout.srimanjunathasweets.com"), "Should return valid redirect sessionUrl");
    console.log("Mock Redirect URL:", checkoutData.sessionUrl);

  } catch (error) {
    console.error("Test suite execution encountered error:", error);
    failedCount++;
  } finally {
    // Shutdown server
    console.log("\n==================================================");
    console.log("Shutting down integration test server...");
    server.close(() => {
      console.log(`Tests Run Complete.`);
      console.log(`Passed: ${passedCount}`);
      console.log(`Failed: ${failedCount}`);
      console.log("==================================================");
      
      if (failedCount > 0) {
        process.exit(1);
      } else {
        process.exit(0);
      }
    });
  }
}

runTests();
