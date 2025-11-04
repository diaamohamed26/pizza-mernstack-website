import React from "react";
import { motion } from "framer-motion";
import Hero from "../assets/images/hero.jpg";
import { useWishlist } from "../context/WishlistContext";
import PizzaCard from "../components/PizzaCard";

function WishlistPage() {
  const { wishlist, removeFromWishlist, loading } = useWishlist();

  return (
    <main className="bg-gray-50">
      {/* Hero Section */}
      <section
        className="h-[50vh] bg-cover bg-center flex items-center justify-center relative"
        style={{ backgroundImage: `url(${Hero})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <h1 className="relative text-4xl md:text-5xl font-bold text-white z-10">
          Your Wishlist ❤️
        </h1>
      </section>

      {/* Wishlist Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <p className="text-center text-gray-700">Loading wishlist...</p>
          ) : wishlist.length === 0 ? (
            <p className="text-center text-gray-700">Your wishlist is empty.</p>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-red-600 mb-8 text-center">
                Saved Pizzas
              </h2>
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                {wishlist.map((item, index) => {
                  const pizza = item.pizzaId || item; // ✅ safe fallback
                  const id = pizza._id || item._id;

                  return (
                    <motion.div
                      key={id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white p-4 rounded-xl shadow-md"
                    >
                      <PizzaCard pizza={pizza} index={index} />
                      <button
                        onClick={() => removeFromWishlist(id)}
                        className="mt-4 w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
                      >
                        Remove from Wishlist
                      </button>
                    </motion.div>
                  );
                })}
              </motion.div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default WishlistPage;
