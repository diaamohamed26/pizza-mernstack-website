// src/pages/Unauthorized.jsx
import { motion } from "framer-motion";
import Hero from "../assets/images/hero.jpg";

const Unauthorized = () => {
  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section
        className="h-[60vh] bg-cover bg-center flex items-center justify-center relative"
        style={{ backgroundImage: `url(${Hero})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <h1 className="relative text-4xl md:text-5xl font-bold text-white z-10">
          Access Denied 🚫
        </h1>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-8 text-center">
          <motion.h2
            className="text-2xl font-bold text-red-600 mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            You are not authorized!
          </motion.h2>
          <p className="text-gray-700 mb-6">
            🚫 Sorry, you don’t have permission to access this page.
          </p>

          <motion.button
            onClick={() => window.history.back()}
            className="bg-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Go Back
          </motion.button>
        </div>
      </section>
    </main>
  );
};

export default Unauthorized;
