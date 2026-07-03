import db from "../db/knex.js";
import { orderSchema, checkoutSessionSchema } from "../schemas/order.schema.js";

/**
 * POST /api/orders
 * Process incoming sweet orders with Zod validation, price verification,
 * and stock check. Supports Cash vs Online Payment.
 */
export const createOrder = async (req, res) => {
  try {
    // 1. Validate request body against Zod schema
    const validationResult = orderSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return res.status(400).json({
        error: "Bad Request",
        message: "Validation failed",
        details: validationResult.error.flatten().fieldErrors,
      });
    }

    const { customer, items, totalPrice: clientTotalPrice } = validationResult.data;
    const paymentMethod = req.body.paymentMethod || "Cash"; // 'Cash' or 'Online'
    
    let calculatedTotalPrice = 0;
    const verifiedItems = [];

    // 2. Process inside a database transaction to ensure atomicity
    const result = await db.transaction(async (trx) => {
      for (const item of items) {
        const product = await trx("products").where({ id: item.productId }).first();
        
        if (!product) {
          throw new Error(`PRODUCT_NOT_FOUND:${item.productId}`);
        }

        // Dumroot Special Saturday limit
        if (product.name.toLowerCase().includes("dumroot") || product.id === "prod-dumroot-special") {
          const now = new Date();
          const day = now.getDay();
          const hour = now.getHours();
          if (day !== 6 || hour < 12) {
            throw new Error(`DUMROOT_TIME_RESTRICTION:${product.name}`);
          }
        }

        // Verify product prices (prevent frontend tampering) against exact weight columns
        const itemWeight = Number(item.weight) || 1000;
        let expectedPrice;
        if (itemWeight === 250) {
          expectedPrice = product.price_250g !== null && product.price_250g !== undefined ? Number(product.price_250g) : Number(product.price) * 0.25;
        } else if (itemWeight === 500) {
          expectedPrice = product.price_500g !== null && product.price_500g !== undefined ? Number(product.price_500g) : Number(product.price) * 0.50;
        } else if (itemWeight === 750) {
          expectedPrice = product.price_750g !== null && product.price_750g !== undefined ? Number(product.price_750g) : Number(product.price) * 0.75;
        } else {
          expectedPrice = product.price_1000g !== null && product.price_1000g !== undefined ? Number(product.price_1000g) : Number(product.price);
        }
        if (Math.abs(expectedPrice - Number(item.price)) > 0.05) {
          throw new Error(`PRICE_MISMATCH:${product.name}:${expectedPrice}:${item.price}`);
        }

        // Verify stock levels
        if (product.stock < item.quantity) {
          throw new Error(`INSUFFICIENT_STOCK:${product.name}:${product.stock}:${item.quantity}`);
        }

        calculatedTotalPrice += Number(item.price) * item.quantity;
        
        verifiedItems.push({
          productId: item.productId,
          name: `${product.name} (${itemWeight}g)`,
          quantity: item.quantity,
          price: Number(item.price),
          subtotal: Number(item.price) * item.quantity,
        });

        // Decrement stock in SQLite ONLY if Cash on Delivery. 
        // For Online payments, we decrement stock only after successful payment verification.
        if (paymentMethod === "Cash") {
          await trx("products")
            .where({ id: item.productId })
            .decrement("stock", item.quantity);
        }
      }

      // Enforce ₹1499 minimum order limit
      if (calculatedTotalPrice < 1499) {
        throw new Error(`MINIMUM_ORDER_VALUE_NOT_MET:${calculatedTotalPrice}`);
      }

      // Check total price calculations
      if (Math.abs(calculatedTotalPrice - clientTotalPrice) > 0.05) {
        throw new Error(`TOTAL_PRICE_MISMATCH:${calculatedTotalPrice}:${clientTotalPrice}`);
      }

      // Generate order ID: ORD-[YYYYMMDD]-[4-digit-counter]
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const dateStr = `${year}${month}${day}`;
      
      const todayOrders = await trx("orders").where('id', 'like', `ORD-${dateStr}-%`);
      const nextNum = String(todayOrders.length + 1).padStart(4, '0');
      const orderId = `ORD-${dateStr}-${nextNum}`;

      // Insert record into orders table
      await trx("orders").insert({
        id: orderId,
        customer_name: customer.name,
        customer_email: customer.email,
        phone_number: customer.phone,
        shipping_address: customer.address,
        total_amount: calculatedTotalPrice,
        order_status: "Pending",
        payment_status: "Pending", // Default is Pending
        customer_id: req.user.id,
        created_at: trx.fn.now()
      });

      // Insert line items into order_items table
      for (const item of items) {
        const orderItemId = `SMSO-${Date.now().toString().slice(-6)}-${Math.floor(1000 + Math.random() * 9000)}`;
        await trx("order_items").insert({
          id: orderItemId,
          order_id: orderId,
          product_id: item.productId,
          quantity: item.quantity,
          unit_price: item.price
        });
      }

      // If Cash order, record notification and print mock email logs immediately
      if (paymentMethod === "Cash") {
        const itemsSummary = verifiedItems.map(it => `${it.name} x${it.quantity}`).join(", ");
        const notifId = `notif-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        await trx("notifications").insert({
          id: notifId,
          title: "🔔 New Order Received",
          message: `New COD order from ${customer.name} (Total: ₹${calculatedTotalPrice.toFixed(2)}). Items: ${itemsSummary}`,
          is_read: false,
          created_at: trx.fn.now()
        });

        // Console Email Logs
        console.log(`\n==================================================`);
        console.log(`[EMAIL SENT TO ADMIN] 📬`);
        console.log(`Branding: https://res.cloudinary.com/dgxdznsfo/image/upload/v1782812858/ChatGPT_Image_Jun_30_2026_03_11_13_PM_xscdyr.png`);
        console.log(`Subject: New COD Order Alert - ${orderId}`);
        console.log(`To: prakasha.kg22@gmail.com`);
        console.log(`Customer: ${customer.name} | Total: ₹${calculatedTotalPrice.toFixed(2)}`);
        console.log(`==================================================\n`);

        console.log(`\n==================================================`);
        console.log(`[EMAIL SENT TO CUSTOMER] 📬`);
        console.log(`Branding: https://res.cloudinary.com/dgxdznsfo/image/upload/v1782812858/ChatGPT_Image_Jun_30_2026_03_11_13_PM_xscdyr.png`);
        console.log(`Subject: Order Placed Successfully - ${orderId}`);
        console.log(`To: ${customer.email}`);
        console.log(`Your COD order has been saved successfully in our system!`);
        console.log(`==================================================\n`);
      }

      return { orderId, calculatedTotalPrice };
    });

    if (paymentMethod === "Online") {
      const mockRazorpayOrderId = `rzp_order_${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
      return res.status(201).json({
        success: true,
        orderId: result.orderId,
        razorpayOrderId: mockRazorpayOrderId,
        totalPrice: result.calculatedTotalPrice,
        paymentStatus: "Pending",
        paymentMethod: "Online",
        message: "Order initialized. Please direct client to checkout simulation."
      });
    }

    return res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      orderId: result.orderId,
      orderDate: new Date().toISOString(),
      customer,
      items: verifiedItems,
      totalPrice: result.calculatedTotalPrice,
      status: "Pending",
      paymentStatus: "Pending",
      paymentMethod: "Cash"
    });

  } catch (error) {
    console.error("Order insertion encountered error:", error.message);
    
    // Parse known business error tags thrown from the transaction
    if (error.message.startsWith("PRODUCT_NOT_FOUND:")) {
      const prodId = error.message.split(":")[1];
      return res.status(400).json({
        error: "Bad Request",
        message: `Product with ID ${prodId} does not exist in our catalog.`,
      });
    }
    
    if (error.message.startsWith("PRICE_MISMATCH:")) {
      const [_, name, dbPrice, clientPrice] = error.message.split(":");
      return res.status(400).json({
        error: "Bad Request",
        message: `Price mismatch for product '${name}'. Catalog price: ${dbPrice}, submitted: ${clientPrice}`,
      });
    }
    
    if (error.message.startsWith("INSUFFICIENT_STOCK:")) {
      const [_, name, available, requested] = error.message.split(":");
      return res.status(400).json({
        error: "Bad Request",
        message: `Insufficient stock for product '${name}'. Available: ${available}, requested: ${requested}`,
      });
    }
    
    if (error.message.startsWith("TOTAL_PRICE_MISMATCH:")) {
      const [_, calculated, submitted] = error.message.split(":");
      return res.status(400).json({
        error: "Bad Request",
        message: `Total price mismatch. Calculated: ${calculated}, submitted: ${submitted}`,
      });
    }

    if (error.message.startsWith("MINIMUM_ORDER_VALUE_NOT_MET:")) {
      const val = error.message.split(":")[1];
      return res.status(400).json({
        error: "Bad Request",
        message: `Order total of ₹${parseFloat(val).toFixed(2)} is below the minimum required value of ₹1499. Please add more items to place your order.`,
      });
    }

    if (error.message.startsWith("DUMROOT_TIME_RESTRICTION:")) {
      const name = error.message.split(":")[1];
      return res.status(400).json({
        error: "Bad Request",
        message: `Product '${name}' is available only on Saturdays from 12:00 PM onwards.`,
      });
    }

    return res.status(500).json({
      error: "Internal Server Error",
      message: "Could not process order",
    });
  }
};

/**
 * POST /api/orders/razorpay-verify
 * Verifies mock signature, records payment state, adjusts stocks,
 * and inserts real-time admin alert logs.
 */
export const verifyRazorpayPayment = async (req, res) => {
  try {
    const { orderId, paymentMethod, razorpayPaymentId, status } = req.body;
    
    if (!orderId) {
      return res.status(400).json({ error: "Bad Request", message: "orderId is required" });
    }

    const order = await db("orders").where({ id: orderId }).first();
    if (!order) {
      return res.status(404).json({ error: "Not Found", message: "Order not found" });
    }

    if (status === "success") {
      if (order.payment_status === "Paid") {
        return res.status(200).json({ success: true, message: "Order already paid" });
      }

      await db.transaction(async (trx) => {
        // 1. Decrement stock levels of the ordered products and fetch details
        const items = await trx("order_items")
          .leftJoin("products", "order_items.product_id", "=", "products.id")
          .where({ "order_items.order_id": orderId })
          .select("order_items.*", "products.name as name");

        for (const item of items) {
          const product = await trx("products").where({ id: item.product_id }).first();
          if (product) {
            if (product.stock < item.quantity) {
              throw new Error(`INSUFFICIENT_STOCK:${product.name}:${product.stock}:${item.quantity}`);
            }
            await trx("products")
              .where({ id: item.product_id })
              .decrement("stock", item.quantity);
          }
        }

        // 2. Update order payment and order status
        await trx("orders").where({ id: orderId }).update({
          payment_status: "Paid",
          order_status: "Confirmed"
        });

        // 3. Record payment details
        const paymentId = `pay-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        await trx("payments").insert({
          id: paymentId,
          order_id: orderId,
          payment_method: paymentMethod || "UPI",
          transaction_id: `txn-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
          razorpay_payment_id: razorpayPaymentId || `pay_rzp_${Date.now()}`,
          amount: order.total_amount,
          payment_status: "Paid",
          created_at: trx.fn.now()
        });

        // 4. Log alert notification
        const itemsSummary = items.map(it => `${it.name || "Sweets"} x${it.quantity}`).join(", ");
        const notifId = `notif-${Date.now()}`;
        await trx("notifications").insert({
          id: notifId,
          title: "🔔 New Order Received",
          message: `New Online order received from ${order.customer_name} (Total: ₹${order.total_amount.toFixed(2)}). Items: ${itemsSummary}`,
          is_read: false,
          created_at: trx.fn.now()
        });

        // 5. Mock Email Log Triggers
        console.log(`\n==================================================`);
        console.log(`[EMAIL SENT TO ADMIN] 📬`);
        console.log(`Branding: https://res.cloudinary.com/dgxdznsfo/image/upload/v1782812858/ChatGPT_Image_Jun_30_2026_03_11_13_PM_xscdyr.png`);
        console.log(`Subject: New Online Order Alert - ${orderId}`);
        console.log(`To: prakasha.kg22@gmail.com`);
        console.log(`Customer: ${order.customer_name} | Total: ₹${order.total_amount}`);
        console.log(`==================================================\n`);

        console.log(`\n==================================================`);
        console.log(`[EMAIL SENT TO CUSTOMER] 📬`);
        console.log(`Branding: https://res.cloudinary.com/dgxdznsfo/image/upload/v1782812858/ChatGPT_Image_Jun_30_2026_03_11_13_PM_xscdyr.png`);
        console.log(`Subject: Sweet Order Confirmation - ${orderId}`);
        console.log(`To: ${order.customer_email}`);
        console.log(`Preparation has started! Thank you for purchasing from SMS.`);
        console.log(`==================================================\n`);
      });

      return res.status(200).json({ success: true, message: "Payment verified successfully" });
    } else {
      // Payment Failed logic
      await db("orders").where({ id: orderId }).update({
        payment_status: "Failed"
      });

      const paymentId = `pay-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      await db("payments").insert({
        id: paymentId,
        order_id: orderId,
        payment_method: paymentMethod || "Online",
        transaction_id: null,
        razorpay_payment_id: null,
        amount: order.total_amount,
        payment_status: "Failed",
        created_at: db.fn.now()
      });

      return res.status(200).json({ success: false, message: "Payment marked as failed." });
    }
  } catch (error) {
    console.error("Error in verifyRazorpayPayment:", error.message);
    if (error.message.startsWith("INSUFFICIENT_STOCK:")) {
      const [_, name, stock, qty] = error.message.split(":");
      return res.status(400).json({
        error: "Bad Request",
        message: `Insufficient stock for product ${name}. Available: ${stock}, Requested: ${qty}`
      });
    }
    return res.status(500).json({ error: "Internal Server Error", message: "Failed to verify payment" });
  }
};

/**
 * GET /api/notifications
 * Retrieves all dashboard alerts and system warnings
 */
export const getNotifications = async (req, res) => {
  try {
    const list = await db("notifications").orderBy("created_at", "desc").limit(20);
    return res.status(200).json(list);
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return res.status(500).json({ error: "Internal Server Error", message: "Could not retrieve notifications" });
  }
};

export const updateNotification = async (req, res) => {
  try {
    const { id } = req.params;
    const { is_read } = req.body;
    
    const notif = await db("notifications").where({ id }).first();
    if (!notif) {
      return res.status(404).json({ error: "Not Found", message: `Notification with ID ${id} not found.` });
    }

    await db("notifications").where({ id }).update({ is_read: Boolean(is_read) });
    const updated = await db("notifications").where({ id }).first();
    return res.status(200).json(updated);
  } catch (error) {
    console.error("Error in updateNotification:", error);
    return res.status(500).json({ error: "Internal Server Error", message: "Failed to update notification." });
  }
};

export const markAllNotificationsRead = async (req, res) => {
  try {
    await db("notifications").update({ is_read: true });
    return res.status(200).json({ success: true, message: "All notifications marked as read." });
  } catch (error) {
    console.error("Error in markAllNotificationsRead:", error);
    return res.status(500).json({ error: "Internal Server Error", message: "Failed to update notifications." });
  }
};

/**
 * POST /api/orders/checkout-session
 * Mock Stripe checkout session
 */
export const createCheckoutSession = async (req, res) => {
  try {
    const validationResult = checkoutSessionSchema.safeParse(req.body);
    if (!validationResult.success) {
      return res.status(400).json({
        error: "Bad Request",
        message: "Validation failed",
        details: validationResult.error.flatten().fieldErrors,
      });
    }

    const { items, successUrl, cancelUrl } = validationResult.data;
    let sessionTotal = 0;

    for (const item of items) {
      const product = await db("products").where({ id: item.productId }).first();
      if (!product) {
        return res.status(400).json({ error: "Bad Request", message: `Product ${item.productId} not found` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ error: "Bad Request", message: `Product ${product.name} out of stock` });
      }

      // Dumroot Special Saturday limit
      if (product.name.toLowerCase().includes("dumroot") || product.id === "prod-dumroot-special") {
        const now = new Date();
        const day = now.getDay();
        const hour = now.getHours();
        if (day !== 6 || hour < 12) {
          return res.status(400).json({
            error: "Bad Request",
            message: `Product '${product.name}' is available only on Saturdays from 12:00 PM onwards.`
          });
        }
      }

      const itemWeight = Number(item.weight) || 1000;
      sessionTotal += Number(product.price) * (itemWeight / 1000) * item.quantity;
    }

    if (sessionTotal < 1499) {
      return res.status(400).json({
        error: "Bad Request",
        message: `Order total is below the minimum required value of ₹1499.`
      });
    }

    const sessionId = `cs_test_SMS_${Math.random().toString(36).substring(2, 15).toUpperCase()}`;
    const sessionUrl = `https://checkout.srimanjunathasweets.com/pay/${sessionId}?success_url=${encodeURIComponent(successUrl)}&cancel_url=${encodeURIComponent(cancelUrl)}`;

    return res.status(200).json({
      sessionId,
      sessionUrl,
      amountTotal: sessionTotal,
      currency: "INR",
      paymentStatus: "unpaid",
    });
  } catch (error) {
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

/**
 * GET /api/orders
 * Retrieves all customer orders
 */
export const getAllOrders = async (req, res) => {
  try {
    const orders = await db("orders").orderBy("created_at", "desc");
    
    const detailedOrders = await Promise.all(orders.map(async (order) => {
      const items = await db("order_items")
        .leftJoin("products", "order_items.product_id", "=", "products.id")
        .where({ "order_items.order_id": order.id })
        .select(
          "order_items.id as orderItemId",
          "order_items.product_id as productId",
          "products.name as name",
          "products.price as basePrice",
          "order_items.quantity as quantity",
          "order_items.unit_price as price"
        );
      
      return {
        id: order.id,
        customer_name: order.customer_name,
        customer_email: order.customer_email,
        phone_number: order.phone_number,
        shipping_address: order.shipping_address,
        total_amount: Number(order.total_amount),
        order_status: order.order_status,
        payment_status: order.payment_status,
        created_at: order.created_at,
        customer_id: order.customer_id,
        items: items.map(item => {
          const basePrice = Number(item.basePrice) || Number(item.price);
          const weight = Math.round((Number(item.price) / basePrice) * 1000);
          return {
            productId: item.productId,
            name: `${item.name || "Deleted Sweet Product"} (${weight}g)`,
            quantity: item.quantity,
            price: Number(item.price),
            subtotal: Number(item.price) * item.quantity
          };
        })
      };
    }));

    return res.status(200).json(detailedOrders);
  } catch (error) {
    console.error("Error in getAllOrders:", error);
    return res.status(500).json({ error: "Internal Server Error", message: "Failed to get all orders" });
  }
};

/**
 * GET /api/orders/customer
 * Retrieves all orders matched to a customer's email address
 */
export const getOrdersByCustomerEmail = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) {
      return res.status(400).json({ error: "Bad Request", message: "Query parameter 'email' is required." });
    }

    const orders = await db("orders")
      .where(db.raw("LOWER(customer_email) = ?", [email.toLowerCase()]))
      .orderBy("created_at", "desc");
    
    const detailedOrders = await Promise.all(orders.map(async (order) => {
      const items = await db("order_items")
        .leftJoin("products", "order_items.product_id", "=", "products.id")
        .where({ "order_items.order_id": order.id })
        .select(
          "order_items.id as orderItemId",
          "order_items.product_id as productId",
          "products.name as name",
          "products.price as basePrice",
          "order_items.quantity as quantity",
          "order_items.unit_price as price"
        );
      
      return {
        id: order.id,
        customer_name: order.customer_name,
        customer_email: order.customer_email,
        phone_number: order.phone_number,
        shipping_address: order.shipping_address,
        total_amount: Number(order.total_amount),
        order_status: order.order_status,
        payment_status: order.payment_status,
        created_at: order.created_at,
        items: items.map(item => {
          const basePrice = Number(item.basePrice) || Number(item.price);
          const weight = Math.round((Number(item.price) / basePrice) * 1000);
          return {
            productId: item.productId,
            name: `${item.name || "Deleted Sweet Product"} (${weight}g)`,
            quantity: item.quantity,
            price: Number(item.price),
            subtotal: Number(item.price) * item.quantity
          };
        })
      };
    }));

    return res.status(200).json(detailedOrders);
  } catch (error) {
    console.error("Error in getOrdersByCustomerEmail:", error);
    return res.status(500).json({ error: "Internal Server Error", message: "Failed to get customer orders" });
  }
};

/**
 * PUT /api/orders/:id
 * Updates status of a customer order in SQLite (with email triggers)
 */
export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, paymentStatus } = req.body;

    const orderExists = await db("orders").where({ id }).first();
    if (!orderExists) {
      return res.status(404).json({ error: "Not Found", message: `Order with ID ${id} does not exist` });
    }

    const updates = {};
    if (status) {
      const validStatuses = ["Pending", "Confirmed", "Preparing", "Shipped", "Delivered", "Cancelled"];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ error: "Bad Request", message: "Invalid status value" });
      }
      updates.order_status = status;

      // Status Notification Log
      console.log(`\n==================================================`);
      console.log(`[EMAIL/SMS SENT TO CUSTOMER] 📬`);
      console.log(`To: ${orderExists.customer_email}`);
      console.log(`Subject: Order ${id} Status Update`);
      console.log(`Dear ${orderExists.customer_name}, the status of your order has changed to: "${status}".`);
      console.log(`==================================================\n`);
    }

    if (paymentStatus) {
      const validPaymentStatuses = ["Pending", "Paid", "Failed"];
      if (!validPaymentStatuses.includes(paymentStatus)) {
        return res.status(400).json({ error: "Bad Request", message: "Invalid paymentStatus value" });
      }
      updates.payment_status = paymentStatus;
    }

    await db("orders").where({ id }).update(updates);

    const updatedOrder = await db("orders").where({ id }).first();
    return res.status(200).json(updatedOrder);
  } catch (error) {
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
