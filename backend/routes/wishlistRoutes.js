import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from "../controllers/wishlistController.js";

const router = express.Router();

router.get("/", verifyToken, getWishlist);
router.post("/", verifyToken, addToWishlist);
router.delete("/:pizzaId", verifyToken, removeFromWishlist);

export default router;
