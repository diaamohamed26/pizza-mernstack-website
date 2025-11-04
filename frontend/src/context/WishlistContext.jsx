import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "./AuthContext";

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
  const { accessToken, isAuthenticated } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = async () => {
    try {
      if (!isAuthenticated) return setWishlist([]);

      setLoading(true);
      const { data } = await axios.get("http://localhost:5000/api/wishlist", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setWishlist(data);
    } catch (err) {
      console.error("❌ Error fetching wishlist:", err);
      setWishlist([]);
    } finally {
      setLoading(false);
    }
  };

  const addToWishlist = async (pizzaId) => {
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/wishlist",
        { pizzaId },
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      setWishlist(data);
    } catch (err) {
      console.error("❌ Error adding to wishlist:", err);
    }
  };

  const removeFromWishlist = async (pizzaId) => {
    try {
      const { data } = await axios.delete(
        `http://localhost:5000/api/wishlist/${pizzaId}`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      setWishlist(data);
    } catch (err) {
      console.error("❌ Error removing from wishlist:", err);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, [isAuthenticated]);

  return (
    <WishlistContext.Provider
      value={{ wishlist, loading, addToWishlist, removeFromWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
