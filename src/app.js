import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import productRoutes from "./routes/product.routes.js";
import orderRoutes from "./routes/order.routes.js";
import wishlistRoutes from "./routes/wishlist.routes.js";
import authRoutes from "./routes/auth.routes.js";
import { getNotifications, updateNotification, markAllNotificationsRead } from "./controllers/order.controller.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Enable Cross-Origin Resource Sharing
app.use(cors());

// Parse JSON request payloads
app.use(express.json());

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Serve static files from the frontend build folder (dist) using absolute path resolution
app.use(express.static(path.resolve(__dirname, "..", "frontend", "dist")));

// API Routing
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/auth", authRoutes);
app.get("/api/notifications", getNotifications);
app.put("/api/notifications/read-all", markAllNotificationsRead);
app.put("/api/notifications/:id", updateNotification);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    service: "Sri Manjunatha Sweets Backend API"
  });
});

// Capture undefined paths and return clean 404
app.use("/api/*", (req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: `Endpoint ${req.originalUrl} does not exist.`
  });
});

// Catch-all route for SPA routing: serve index.html for all non-API paths
app.get("*", (req, res) => {
  res.sendFile(path.resolve(__dirname, "..", "frontend", "dist", "index.html"));
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Unhandled Server Error:", err);
  
  // Handle JSON syntax parsing errors
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      error: "Bad Request",
      message: "Malformed JSON payload"
    });
  }

  return res.status(500).json({
    error: "Internal Server Error",
    message: "An unexpected error occurred on the server"
  });
});

export default app;
