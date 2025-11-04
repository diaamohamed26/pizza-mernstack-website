import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

// ============================================
// 🌍 Environment Setup
// ============================================
dotenv.config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ============================================
// ⚙️ Middlewares
// ============================================
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());

// ============================================
// 📁 Static Folders for File Uploads
// ============================================
const uploadDirs = ["uploads/profile", "uploads/pizzas"];
uploadDirs.forEach((dir) => {
  const fullPath = path.join(__dirname, dir);
  if (!fs.existsSync(fullPath)) fs.mkdirSync(fullPath, { recursive: true });
  app.use(`/${dir}`, express.static(fullPath));
});

// ============================================
// 🚏 Routes
// ============================================
import authRoutes from "./routes/auth.js";
import adminRoutes from "./routes/admin.js";
import pizzaRoutes from "./routes/pizza.js";
import cartRoutes from "./routes/cartRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import contactRoutes from "./routes/contact.js";
import adminOrdersRoutes from "./routes/admin/adminOrders.js"; // ✅ Admin Orders
import adminUserRoutes from "./routes/admin/adminUser.js";

// Base route
app.get("/", (req, res) => {
  res.status(200).json({ message: "🍕 Pizza API is running successfully!" });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/pizzas", pizzaRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/admin/orders", adminOrdersRoutes); // Admin-only orders
app.use("/api/admin/users", adminUserRoutes);

// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: "Endpoint Not Found" });
});

// ============================================
// 🧠 MongoDB Connection
// ============================================
const connectDB = async () => {
  try {
    mongoose.set("strictQuery", false);
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected successfully!");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
};

// ============================================
// 🚀 Start Server
// ============================================
const startServer = async () => {
  await connectDB();
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🌐 Frontend URL: ${process.env.CLIENT_URL || "http://localhost:5173"}`);
  });
};

startServer();

// ============================================
// 🧯 Global Error Handler
// ============================================
app.use((err, req, res, next) => {
  console.error("🔥 Server Error:", err.stack || err);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});
