import User from "../models/User.js";
import mongoose from "mongoose";

// 🛒 GET Cart
export const getCart = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("cart.pizzaId");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user.cart || []);
  } catch (err) {
    console.error("❌ Get cart error:", err);
    res.status(500).json({ message: "Server error while fetching cart" });
  }
};

// ➕ ADD to Cart
export const addToCart = async (req, res) => {
  try {
    const { pizzaId } = req.body;

    if (!pizzaId)
      return res.status(400).json({ message: "pizzaId is required" });

    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(pizzaId)) {
      return res.status(400).json({ message: "Invalid pizzaId" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (!user.cart) user.cart = [];

    // 🔍 Check if pizza already exists in cart
    const existingItem = user.cart.find(
      (item) => item.pizzaId?.toString() === pizzaId
    );

    if (existingItem) {
      // ✅ Increment quantity if exists
      existingItem.quantity += 1;
    } else {
      // ✅ Add new pizza with quantity 1
      user.cart.push({ pizzaId, quantity: 1 });
    }

    await user.save();
    const populatedUser = await user.populate("cart.pizzaId");

    res.json(populatedUser.cart);
  } catch (err) {
    console.error("❌ Add to cart error:", err);
    res.status(500).json({ message: "Server error while adding to cart" });
  }
};

// ❌ REMOVE from Cart
export const removeFromCart = async (req, res) => {
  try {
    const { pizzaId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(pizzaId)) {
      return res.status(400).json({ message: "Invalid pizzaId" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // ✅ Remove item from cart
    user.cart = user.cart.filter(
      (item) => item.pizzaId?.toString() !== pizzaId
    );

    await user.save();
    const populatedUser = await user.populate("cart.pizzaId");

    res.json(populatedUser.cart);
  } catch (err) {
    console.error("❌ Remove from cart error:", err);
    res.status(500).json({ message: "Server error while removing item" });
  }
};

// 🔁 UPDATE Quantity
export const updateQuantity = async (req, res) => {
  try {
    const { pizzaId, quantity } = req.body;

    if (!pizzaId || quantity == null) {
      return res.status(400).json({ message: "pizzaId and quantity are required" });
    }

    if (!mongoose.Types.ObjectId.isValid(pizzaId)) {
      return res.status(400).json({ message: "Invalid pizzaId" });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const item = user.cart.find(
      (i) => i.pizzaId?.toString() === pizzaId
    );

    if (!item)
      return res.status(404).json({ message: "Pizza not found in cart" });

    // ✅ Prevent zero or negative values
    item.quantity = Math.max(Number(quantity), 1);

    await user.save();
    const populatedUser = await user.populate("cart.pizzaId");

    res.json(populatedUser.cart);
  } catch (err) {
    console.error("❌ Update cart quantity error:", err);
    res.status(500).json({ message: "Server error while updating quantity" });
  }
};
