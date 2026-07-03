import dotenv from "dotenv";
import app from "./src/app.js";

// Load environment variables from .env file
dotenv.config();

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || "development";

const server = app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(` Sri Manjunatha Sweets API Server Started `);
  console.log(`==================================================`);
  console.log(` Port     : ${PORT}`);
  console.log(` Mode     : ${NODE_ENV}`);
  console.log(` URL      : http://localhost:${PORT}`);
  console.log(` Health   : http://localhost:${PORT}/api/health`);
  console.log(` Products : http://localhost:${PORT}/api/products`);
  console.log(`==================================================`);
});

// Graceful shutdown handling
const shutdown = () => {
  console.log("Shutting down server gracefully...");
  server.close(() => {
    console.log("Server closed.");
    process.exit(0);
  });
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
