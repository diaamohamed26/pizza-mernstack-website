import express from "express";
import {
  getAllUsers,
  deleteUser,
  updateUserRole,
} from "../../controllers/admin/adminuserController.js";
import { protect, adminOnly } from "../../middleware/auth.js";

const router = express.Router();

// ✅ Routes
router.get("/", protect, adminOnly, getAllUsers);
router.delete("/:id", protect, adminOnly, deleteUser);
router.put("/:id", protect, adminOnly, updateUserRole);

export default router;
