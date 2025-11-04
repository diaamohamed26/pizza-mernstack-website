import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import PizzaCard from "../components/PizzaCard";
import { toast } from "react-hot-toast";

function FeaturedPizza() {
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Animation variants for staggered items
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  // Fetch featured pizzas
  useEffect(() => {
    const fetchPizzas = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await axios.get("http://localhost:5000/api/pizzas/featured");
        // Ensure we always have an array
        setPizzas(Array.isArray(data) ? data : data.pizzas || []);
      } catch (err) {
        setError("Failed to load featured pizzas.");
        toast.error("Failed to load featured pizzas 😞");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPizzas();
  }, []);

  // Loading state
  if (loading) {
    return (
      <section className="bg-white py-16" id="menu">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">⭐ Featured Pizzas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array(6)
              .fill()
              .map((_, i) => (
                <div
                  key={i}
                  className="h-64 bg-gray-100 rounded-xl animate-pulse"
                />
              ))}
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="text-center py-20 text-red-600 font-medium">{error}</div>
    );
  }

  return (
    <section className="bg-white py-16" id="menu">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          ⭐ Featured Pizzas
        </h2>

        {pizzas.length === 0 ? (
          <p className="text-center text-gray-500">
            No featured pizzas available at the moment 🍕
          </p>
        ) : (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {pizzas.map((pizza, index) => (
              <motion.div
                key={pizza._id || index}
                variants={itemVariants}
                whileHover={{ scale: 1.03 }}
              >
                <PizzaCard
                  pizza={pizza}
                  index={index}
                  cart={cart || []}
                  wishlist={wishlist || []}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default FeaturedPizza;
