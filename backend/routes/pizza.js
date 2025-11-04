import express from "express";
import Pizza from "../models/Pizza.js";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// =====================
// Multer setup for pizza image uploads
// =====================
const pizzaStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads/pizzas"));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage: pizzaStorage });

// =====================
// GET all pizzas (public)
// =====================
router.get("/", async (req, res) => {
  try {
    const pizzas = await Pizza.find();
    res.status(200).json({ success: true, pizzas });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error fetching pizzas" });
  }
});

// =====================
// GET featured pizzas (public)
// =====================
router.get("/featured", async (req, res) => {
  try {
    const featuredPizzas = await Pizza.find({ featured: true }).limit(6);
    res.status(200).json({ success: true, pizzas: featuredPizzas });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error fetching featured pizzas" });
  }
});

// =====================
// CREATE pizza (admin only)
// =====================
router.post("/", protect, adminOnly, upload.single("image"), async (req, res) => {
  try {
    const { name, description, category, price, rating, featured } = req.body;
    const image = req.file ? `/uploads/pizzas/${req.file.filename}` : "";

    const pizza = new Pizza({ name, description, category, price, rating, featured, image });
    await pizza.save();
    res.status(201).json({ success: true, pizza });
  } catch (err) {
    console.error(err);
    res.status(400).json({ success: false, message: err.message });
  }
});

// =====================
// UPDATE pizza (admin only)
// =====================
router.put("/:id", protect, adminOnly, upload.single("image"), async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (req.file) updateData.image = `/uploads/pizzas/${req.file.filename}`;

    const updatedPizza = await Pizza.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updatedPizza) return res.status(404).json({ success: false, message: "Pizza not found" });

    res.status(200).json({ success: true, pizza: updatedPizza });
  } catch (err) {
    console.error(err);
    res.status(400).json({ success: false, message: err.message });
  }
});

// =====================
// DELETE pizza (admin only)
// =====================
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const deletedPizza = await Pizza.findByIdAndDelete(req.params.id);
    if (!deletedPizza) return res.status(404).json({ success: false, message: "Pizza not found" });

    res.status(200).json({ success: true, message: "Pizza deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
