import db from "../db/knex.js";

/**
 * GET /api/products
 * Retrieves all products, with optional filtering by category from SQLite
 */
export const getAllProducts = async (req, res) => {
  try {
    const { category, search } = req.query;
    
    let query = db("products");
    
    if (category) {
      // Perform a case-insensitive search by category
      query = query.where(db.raw("LOWER(category) = ?", [category.toLowerCase()]));
    }

    if (search) {
      // Perform a case-insensitive search by name or description
      query = query.where(function() {
        this.where(db.raw("LOWER(name) LIKE ?", [`%${search.toLowerCase()}%`]))
            .orWhere(db.raw("LOWER(description) LIKE ?", [`%${search.toLowerCase()}%`]));
      });
    }
    
    const products = await query;
    return res.status(200).json(products);
  } catch (error) {
    console.error("Error retrieving products from database:", error);
    return res.status(500).json({
      error: "Internal Server Error",
      message: "Could not retrieve products"
    });
  }
};

/**
 * GET /api/products/:id
 * Retrieves details for a single product by ID from SQLite
 */
export const getProductById = async (req, res) => {
  try {
    const productId = req.params.id;
    
    const product = await db("products").where({ id: productId }).first();
    
    if (!product) {
      return res.status(404).json({
        error: "Not Found",
        message: `Product with ID ${productId} does not exist`
      });
    }
    
    return res.status(200).json(product);
  } catch (error) {
    console.error("Error retrieving product details:", error);
    return res.status(500).json({
      error: "Internal Server Error",
      message: "Could not retrieve product details"
    });
  }
};

/**
 * POST /api/products
 * Adds a new product record to SQLite
 */
export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, image_url, is_available, stock, price_250g, price_500g, price_750g, price_1000g } = req.body;
    
    if (!name || !category || price === undefined) {
      return res.status(400).json({
        error: "Bad Request",
        message: "Missing required fields: name, category, price"
      });
    }

    const id = `prod-${Date.now()}`;
    await db("products").insert({
      id,
      name,
      description: description || "",
      price: Number(price),
      price_250g: price_250g !== undefined ? Number(price_250g) : Number(price) * 0.25,
      price_500g: price_500g !== undefined ? Number(price_500g) : Number(price) * 0.5,
      price_750g: price_750g !== undefined ? Number(price_750g) : Number(price) * 0.75,
      price_1000g: price_1000g !== undefined ? Number(price_1000g) : Number(price),
      category,
      image_url: image_url || "/images/mysore_pak.jpg",
      is_available: is_available !== undefined ? Boolean(is_available) : true,
      stock: stock !== undefined ? Number(stock) : 0
    });

    const newProduct = await db("products").where({ id }).first();
    return res.status(201).json(newProduct);
  } catch (error) {
    console.error("Error creating product:", error);
    return res.status(500).json({
      error: "Internal Server Error",
      message: "Could not create product"
    });
  }
};

/**
 * PUT /api/products/:id
 * Updates sweet product details in SQLite
 */
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, category, image_url, is_available, stock, price_250g, price_500g, price_750g, price_1000g } = req.body;

    const productExists = await db("products").where({ id }).first();
    if (!productExists) {
      return res.status(404).json({
        error: "Not Found",
        message: `Product with ID ${id} does not exist`
      });
    }

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (price !== undefined) updateData.price = Number(price);
    if (category !== undefined) updateData.category = category;
    if (image_url !== undefined) updateData.image_url = image_url;
    if (is_available !== undefined) updateData.is_available = Boolean(is_available);
    if (stock !== undefined) updateData.stock = Number(stock);
    if (price_250g !== undefined) updateData.price_250g = Number(price_250g);
    if (price_500g !== undefined) updateData.price_500g = Number(price_500g);
    if (price_750g !== undefined) updateData.price_750g = Number(price_750g);
    if (price_1000g !== undefined) updateData.price_1000g = Number(price_1000g);

    await db("products").where({ id }).update(updateData);

    const updatedProduct = await db("products").where({ id }).first();
    return res.status(200).json(updatedProduct);
  } catch (error) {
    console.error("Error updating product:", error);
    return res.status(500).json({
      error: "Internal Server Error",
      message: "Could not update product"
    });
  }
};

/**
 * DELETE /api/products/:id
 * Removes a product from products table
 */
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const productExists = await db("products").where({ id }).first();
    if (!productExists) {
      return res.status(404).json({
        error: "Not Found",
        message: `Product with ID ${id} does not exist`
      });
    }

    try {
      await db("products").where({ id }).del();
    } catch (err) {
      if (err.message.includes("FOREIGN KEY constraint failed") || err.code === "SQLITE_CONSTRAINT") {
        return res.status(400).json({
          error: "Bad Request",
          message: "Cannot delete this sweet because it is associated with past customer orders. You can set its availability to false instead."
        });
      }
      throw err;
    }

    return res.status(200).json({
      success: true,
      message: `Product with ID ${id} deleted successfully`
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    return res.status(500).json({
      error: "Internal Server Error",
      message: "Could not delete product"
    });
  }
};
