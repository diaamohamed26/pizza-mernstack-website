import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { accessToken, isAuthenticated } = useAuth();
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch cart when user logs in
  useEffect(() => {
    if (isAuthenticated) fetchCart();
    else setCart([]);
  }, [isAuthenticated]);

  // 🛒 Fetch Cart
  const fetchCart = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("http://localhost:5000/api/cart", {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      setCart(data);
    } catch (err) {
      console.error("❌ Fetch cart error:", err);
      toast.error("Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  // ➕ Add to Cart
  const addToCart = async (pizzaId) => {
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/cart",
        { pizzaId },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );

      // ✅ Update local cart (merge or add)
      setCart((prev) => {
        const existing = prev.find((item) => item.pizzaId._id === pizzaId);
        if (existing) {
          return prev.map((item) =>
            item.pizzaId._id === pizzaId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [...prev, data[data.length - 1]]; // add last item returned
      });

      toast.success("Pizza added to cart 🛒");
    } catch (err) {
      console.error("❌ Add to cart error:", err);
      toast.error("Failed to add to cart");
    }
  };

  // 🗑️ Remove from Cart
  const removeFromCart = async (pizzaId) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/${pizzaId}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      setCart((prev) => prev.filter((item) => item.pizzaId._id !== pizzaId));
      toast.success("Removed from cart");
    } catch (err) {
      console.error("❌ Remove from cart error:", err);
      toast.error("Failed to remove item");
    }
  };

  // 🔁 Update Quantity
  const updateQuantity = async (pizzaId, quantity) => {
    if (quantity < 1) return;
    try {
      await axios.put(
        "http://localhost:5000/api/cart/quantity",
        { pizzaId, quantity },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );

      // ✅ Update locally
      setCart((prev) =>
        prev.map((item) =>
          item.pizzaId._id === pizzaId ? { ...item, quantity } : item
        )
      );

      toast.success("Quantity updated");
    } catch (err) {
      console.error("❌ Update quantity error:", err);
      toast.error("Failed to update quantity");
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        fetchCart,
        addToCart,
        removeFromCart,
        updateQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
