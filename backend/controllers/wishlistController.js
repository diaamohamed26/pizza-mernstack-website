import User from "../models/User.js";
import mongoose from "mongoose";

// GET Wishlist
export const getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("wishlist.pizzaId");
    res.json(user.wishlist || []);
  } catch (err) {
    console.error("❌ Get wishlist error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ADD to Wishlist
export const addToWishlist = async (req, res) => {
  try {
    const { pizzaId } = req.body;
    if (!mongoose.Types.ObjectId.isValid(pizzaId)) {
      return res.status(400).json({ message: "Invalid pizzaId" });
    }

    const user = await User.findById(req.user.id);
    if (!user.wishlist) user.wishlist = [];

    const exists = user.wishlist.some((i) => i.pizzaId?.toString() === pizzaId);
    if (!exists) user.wishlist.push({ pizzaId });

    await user.save();
    const populatedUser = await user.populate("wishlist.pizzaId");
    res.json(populatedUser.wishlist);
  } catch (err) {
    console.error("❌ Add to wishlist error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// REMOVE from Wishlist
export const removeFromWishlist = async (req, res) => {
  try {
    const { pizzaId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(pizzaId)) {
      return res.status(400).json({ message: "Invalid pizzaId" });
    }

    const user = await User.findById(req.user.id);
    user.wishlist = user.wishlist.filter((i) => i.pizzaId?.toString() !== pizzaId);
    await user.save();

    const populatedUser = await user.populate("wishlist.pizzaId");
    res.json(populatedUser.wishlist);
  } catch (err) {
    console.error("❌ Remove from wishlist error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
