import db from "../db/knex.js";

// GET /api/wishlist?email=...
export const getWishlist = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) {
      return res.status(400).json({ error: "Bad Request", message: "Email is required." });
    }

    const items = await db("wishlist_items")
      .join("products", "wishlist_items.product_id", "=", "products.id")
      .where(db.raw("LOWER(wishlist_items.customer_email) = ?", [email.toLowerCase()]))
      .select("products.*");

    return res.status(200).json(items);
  } catch (error) {
    console.error("Error in getWishlist:", error);
    return res.status(500).json({ error: "Internal Server Error", message: "Failed to get wishlist." });
  }
};

// POST /api/wishlist
export const addToWishlist = async (req, res) => {
  try {
    const { email, productId } = req.body;
    if (!email || !productId) {
      return res.status(400).json({ error: "Bad Request", message: "Email and productId are required." });
    }

    // Verify product exists
    const product = await db("products").where({ id: productId }).first();
    if (!product) {
      return res.status(404).json({ error: "Not Found", message: "Product not found." });
    }

    // Check if already in wishlist
    const exists = await db("wishlist_items")
      .where(db.raw("LOWER(customer_email) = ?", [email.toLowerCase()]))
      .where({ product_id: productId })
      .first();

    if (exists) {
      return res.status(200).json({ success: true, message: "Product already in wishlist." });
    }

    const id = `wish-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    await db("wishlist_items").insert({
      id,
      customer_email: email.toLowerCase(),
      product_id: productId
    });

    return res.status(201).json({ success: true, message: "Added to wishlist successfully." });
  } catch (error) {
    console.error("Error in addToWishlist:", error);
    return res.status(500).json({ error: "Internal Server Error", message: "Failed to add to wishlist." });
  }
};

// DELETE /api/wishlist
export const removeFromWishlist = async (req, res) => {
  try {
    const { email, productId } = req.body;
    if (!email || !productId) {
      return res.status(400).json({ error: "Bad Request", message: "Email and productId are required." });
    }

    await db("wishlist_items")
      .where(db.raw("LOWER(customer_email) = ?", [email.toLowerCase()]))
      .where({ product_id: productId })
      .del();

    return res.status(200).json({ success: true, message: "Removed from wishlist successfully." });
  } catch (error) {
    console.error("Error in removeFromWishlist:", error);
    return res.status(500).json({ error: "Internal Server Error", message: "Failed to remove from wishlist." });
  }
};
