/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import Hero from "../assets/images/hero.jpg";

const HeroSection = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      className="h-screen bg-cover bg-center flex items-center justify-center relative"
      style={{
        backgroundImage: `url(${Hero})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0  bg-opacity-50"></div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center text-white max-w-2xl px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg"
          variants={itemVariants}
        >
          Fresh, Hot & Delicious 🍕
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl mb-8"
          variants={itemVariants}
        >
          Taste the best handmade pizzas baked with love and fresh ingredients.  
          Order now and enjoy the flavors of Italy!
        </motion.p>

        <motion.a
          href="#menu"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block px-8 py-3 bg-red-600 text-white text-lg rounded-lg shadow-md hover:bg-red-700 transition duration-300"
        >
          Order Now
        </motion.a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
