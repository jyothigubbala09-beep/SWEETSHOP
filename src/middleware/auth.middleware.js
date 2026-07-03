import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "SMS_Secret_Key_2026!";

export const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        error: "Unauthorized",
        message: "Access denied. Authentication token is missing or malformed."
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    
    req.user = decoded;
    next();
  } catch (error) {
    console.error("JWT Verification failed:", error.message);
    return res.status(401).json({
      error: "Unauthorized",
      message: "Session expired or invalid token. Please log in again."
    });
  }
};
