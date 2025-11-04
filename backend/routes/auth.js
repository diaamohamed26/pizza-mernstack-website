import express from "express";
import {
  registerUser,
  loginUser,
  updateProfile,
} from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

// 👤 Auth Routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// ⚙️ Update user profile (with optional photo)
router.put("/profile", protect, upload.single("photo"), updateProfile);

export default router;
