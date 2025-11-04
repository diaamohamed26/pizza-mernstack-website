import React, { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

// ⭐ Render rating stars
const renderStars = (rating = 0) =>
  [...Array(5)].map((_, i) => (
    <span key={i} className={i < rating ? "text-yellow-400" : "text-gray-300"}>
      ★
    </span>
  ));

function PizzaCard({ pizza, index }) {
  const { isAuthenticated } = useAuth();
  const { cart = [], addToCart } = useCart();
  const { wishlist = [], addToWishlist, removeFromWishlist } = useWishlist();
  const navigate = useNavigate();

  const [loadingCart, setLoadingCart] = useState(false);
  const [loadingWishlist, setLoadingWishlist] = useState(false);
  const [showViewCart, setShowViewCart] = useState(false);

  const cartItem = cart.find((i) => i.pizzaId?._id === pizza._id);
  const inWishlist = wishlist.some((i) => i.pizzaId?._id === pizza._id);

  // 🛒 Add to Cart (adds 1 at a time)
  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in first");
      return navigate("/auth");
    }
    try {
      setLoadingCart(true);
      await addToCart(pizza._id, 1);
      toast.success(`${pizza.name} added to cart 🛒`);
      setShowViewCart(true);

      // Hide "View Cart" after 4 seconds
      setTimeout(() => setShowViewCart(false), 4000);
    } catch (err) {
      console.error("❌ Add to cart error:", err);
      toast.error("Failed to add to cart");
    } finally {
      setLoadingCart(false);
    }
  };

  // ❤️ Toggle Wishlist
  const handleToggleWishlist = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in first");
      return navigate("/auth");
    }
    try {
      setLoadingWishlist(true);
      if (inWishlist) {
        await removeFromWishlist(pizza._id);
        toast("Removed from wishlist 💔");
      } else {
        await addToWishlist(pizza._id);
        toast.success("Added to wishlist ❤️");
      }
    } catch (err) {
      console.error("❌ Wishlist error:", err);
      toast.error("Failed to update wishlist");
    } finally {
      setLoadingWishlist(false);
    }
  };

  return (
    <motion.div
      className="relative bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
    >
      {/* ❤️ Wishlist button */}
      <button
        onClick={handleToggleWishlist}
        disabled={loadingWishlist}
        className={`absolute top-4 right-4 text-xl transition-transform hover:scale-110 ${
          inWishlist ? "text-red-600" : "text-gray-400"
        }`}
      >
        {inWishlist ? "❤️" : "🤍"}
      </button>

      {/* 🍕 Pizza image */}
      <img
        src={
          pizza.image
            ? pizza.image.startsWith("http")
              ? pizza.image
              : `http://localhost:5000${pizza.image}`
            : "/placeholder.png"
        }
        alt={pizza.name || "Pizza"}
        className="w-full h-84  rounded-t-2xl"
        onError={(e) => (e.target.src = "/placeholder.png")}
      />

      {/* 🧾 Pizza info */}
      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-800">
          {pizza.name || "Unnamed Pizza"}
        </h3>
        <p className="text-gray-600 text-sm mt-2 line-clamp-2">
          {pizza.description || "No description available."}
        </p>
        <div className="flex items-center mt-3">{renderStars(pizza.rating)}</div>

        {/* 💰 Price & Add to Cart */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-lg font-bold text-red-600">
            ${pizza.price?.toFixed(2) || "0.00"}
          </span>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            disabled={loadingCart}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-white transition ${
              loadingCart
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-red-700 hover:bg-red-600"
            }`}
          >
            {loadingCart
              ? "Adding..."
              : cartItem
              ? `In Cart (${cartItem.quantity}) 🛒`
              : "Add 🛒"}
          </motion.button>
        </div>

        {/* ✅ View Cart Button (appears after adding) */}
        {showViewCart && (
          <motion.button
            onClick={() => navigate("/cart")}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full mt-3 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm transition"
          >
            View Cart 🛍️
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}

export default PizzaCard;
