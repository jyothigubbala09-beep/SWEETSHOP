import { Router } from "express";
import { signup, verifyOtp, login, getAllUsers } from "../controllers/auth.controller.js";

const router = Router();

router.post("/signup", signup);
router.post("/verify-otp", verifyOtp);
router.post("/login", login);
router.get("/users", getAllUsers);

export default router;
