import { useState } from "react";
import { motion } from "framer-motion";
import { FaHeart, FaRegHeart, FaShoppingCart } from "react-icons/fa";
import feature from "../assets/images/feature.jpg";
import offer1 from "../assets/images/feature pizza/1.jpg"
import offer2 from "../assets/images/feature pizza/2.jpg"
import offer3 from "../assets/images/feature pizza/3.jpg"

function SpecialOffers() {
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);

  const offers = [
    {
      id: 1,
      title: "Buy 1 Get 1 Free",
      description: "Order any medium pizza and get another one FREE!",
      image: offer1,
      badge: "🔥 Hot Deal",
      price: 120,
    },
    {
      id: 2,
      title: "Family Combo - 20% Off",
      description: "2 Large Pizzas + 4 Drinks + Garlic Bread.",
      image: offer2,
      badge: "-20%",
      price: 350,
    },
    {
      id: 3,
      title: "Free Drink",
      description: "Get a free soft drink with every Large Pizza ordered.",
      image: offer3,
      badge: "🥤 Free Drink",
      price: 180,
    },
  ];

  // ❤️ Toggle Wishlist
  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // 🛒 Add to Cart
  const addToCart = (offer) => {
    setCart((prev) => [...prev, offer]);
    alert(`${offer.title} added to cart!`);
  };

  return (
    <section
      className="relative py-16 bg-cover "
      style={{
        backgroundImage: `url(${feature})`,
      }}
    >
      {/* Overlay for better readability */}
      <div className="absolute inset-0 "></div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <motion.h2
          className="text-3xl font-bold text-center mb-12 text-white"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          🍕 Special Offers
        </motion.h2>

        {/* Offers Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.id}
              className="relative bg-white rounded-2xl shadow-lg overflow-hidden group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {/* Offer Image */}
              <img
                src={offer.image}
                alt={offer.title}
                className="w-full h-87  group-hover:scale-105 transition-transform duration-500"
              />

              {/* Badge */}
              <span className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 text-sm rounded-full shadow-md">
                {offer.badge}
              </span>

              {/* Wishlist (heart icon) */}
              <button
                onClick={() => toggleWishlist(offer.id)}
                className="absolute top-4 right-4 text-2xl text-red-600 hover:scale-110 transition-transform"
              >
                {wishlist.includes(offer.id) ? <FaHeart /> : <FaRegHeart />}
              </button>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {offer.title}
                </h3>
                <p className="text-gray-600 mb-4">{offer.description}</p>

                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-red-600">
                    ${offer.price}
                  </span>
                  <button
                    onClick={() => addToCart(offer)}
                    className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                  >
                    <FaShoppingCart /> Add
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SpecialOffers;
