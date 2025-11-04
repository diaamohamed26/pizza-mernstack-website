import express from "express";
import { getAdminDashboard } from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import User from "../models/User.js";

const router = express.Router();

// ============================================
// 🧭 Admin Dashboard Route
// ============================================
router.get("/dashboard", protect, adminOnly, getAdminDashboard);

// ============================================
// 📸 Upload Admin Profile Photo
// ============================================
router.post(
  "/upload-photo",
  protect,
  adminOnly,
  upload.single("photo"), // expects "photo" field from frontend
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "No file uploaded",
        });
      }

      // ✅ Build the accessible file path
      const photoPath = `/uploads/profile/${req.file.filename}`;

      // ✅ Update the admin's photo in the DB
      const updatedAdmin = await User.findByIdAndUpdate(
        req.user._id,
        { photo: photoPath },
        { new: true, select: "-password" }
      );

      if (!updatedAdmin) {
        return res.status(404).json({
          success: false,
          message: "Admin user not found",
        });
      }

      res.status(200).json({
        success: true,
        message: "Admin photo uploaded successfully!",
        user: updatedAdmin,
      });
    } catch (error) {
      console.error("❌ Error uploading admin photo:", error);
      res.status(500).json({
        success: false,
        message: "Server error while uploading admin photo",
      });
    }
  }
);

export default router;
