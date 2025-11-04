import express from "express";
import {
  getCart,
  addToCart,
  removeFromCart,
  updateQuantity,
} from "../controllers/cartController.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

router.get("/", verifyToken, getCart);
router.post("/", verifyToken, addToCart);
router.delete("/:pizzaId", verifyToken, removeFromCart);
router.put("/quantity", verifyToken, updateQuantity);

export default router;
