import { Router } from "express";
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist
} from "../controllers/wishlist.controller.js";

const router = Router();

router.get("/", getWishlist);
router.post("/", addToWishlist);
router.delete("/", removeFromWishlist);

export default router;
