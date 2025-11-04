import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import Hero from "../assets/images/hero.jpg";
import axios from "axios";
import PizzaCard from "../components/PizzaCard";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function Menu() {
  const [pizzas, setPizzas] = useState([]);
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("default");

  const { user, isAuthenticated } = useAuth();
  const { addToCart, cart, loading: cartLoading } = useCart();
  const { toggleWishlist, isInWishlist, loading: wishlistLoading } = useWishlist();

  // ✅ Fetch pizzas
  useEffect(() => {
    const fetchPizzas = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/pizzas");
        // Make sure pizzas is always an array
        const pizzaArray = Array.isArray(data) ? data : data.pizzas || [];
        setPizzas(pizzaArray);
      } catch (err) {
        console.error("❌ Error fetching pizzas:", err);
        setPizzas([]); // fallback
      }
    };
    fetchPizzas();
  }, []);

  // 🔹 Filtered & Sorted Pizzas
  const displayedPizzas = useMemo(() => {
    if (!Array.isArray(pizzas)) return [];
    let filtered = filter === "All" ? pizzas : pizzas.filter((p) => p.category === filter);

    switch (sort) {
      case "priceLowHigh":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "priceHighLow":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    return filtered;
  }, [pizzas, filter, sort]);

  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section */}
      <section
        className="h-[60vh] bg-cover bg-center flex items-center justify-center relative"
        style={{ backgroundImage: `url(${Hero})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-white text-5xl font-bold text-center"
        >
          Our Delicious Menu 🍕
        </motion.h1>
      </section>

      {/* Filters & Sorting */}
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-wrap gap-4 justify-between items-center">
        <div className="flex gap-3 flex-wrap">
          {["All", "Veg", "Non-Veg", "Special"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg shadow-md transition ${
                filter === cat ? "bg-red-600 text-white" : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          onChange={(e) => setSort(e.target.value)}
          className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          <option value="default">Sort by</option>
          <option value="priceLowHigh">Price: Low → High</option>
          <option value="priceHighLow">Price: High → Low</option>
          <option value="name">Name (A–Z)</option>
        </select>
      </div>

      {/* Pizza Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayedPizzas.length > 0 ? (
          displayedPizzas.map((pizza, index) => (
            <PizzaCard
              key={pizza._id}
              pizza={pizza}
              index={index}
              addToCart={addToCart}
              cart={cart}
              cartLoading={cartLoading}
              toggleWishlist={toggleWishlist}
              isInWishlist={isInWishlist}
              wishlistLoading={wishlistLoading}
              user={user}
              isAuthenticated={isAuthenticated}
            />
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full text-lg">
            No pizzas found for this category 🍕
          </p>
        )}
      </div>
    </div>
  );
}

export default Menu;
