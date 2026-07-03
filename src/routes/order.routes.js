import { Router } from "express";
import { 
  createOrder, 
  createCheckoutSession,
  getAllOrders,
  updateOrderStatus,
  getOrdersByCustomerEmail,
  verifyRazorpayPayment
} from "../controllers/order.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/", authMiddleware, createOrder);
router.post("/checkout-session", authMiddleware, createCheckoutSession);
router.post("/razorpay-verify", verifyRazorpayPayment);
router.get("/customer", getOrdersByCustomerEmail);
router.get("/", getAllOrders);
router.put("/:id", updateOrderStatus);

export default router;
