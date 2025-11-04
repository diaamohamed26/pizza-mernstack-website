import { motion } from "framer-motion";
import Hero from "../assets/images/hero.jpg"

const About = () => {
  return (
    <div className="bg-white text-gray-800 overflow-hidden">
      {/* 🔹 Hero Section with Background */}
      <section
        className="h-[60vh] bg-cover bg-center flex items-center justify-center relative"
        style={{
          backgroundImage:
            `url(${Hero})`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0  bg-opacity-50"></div>

        {/* Text */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-white text-4xl md:text-6xl font-bold text-center"
        >
          About Us
        </motion.h1>
      </section>

      {/* 🔹 About Content Section */}
      <section className="py-16 px-6 md:px-20 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Image Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <img
            src="https://img1.wsimg.com/isteam/ip/538bcd6d-a924-461e-a467-d49ed06293ca/SRO_1507-7e12095.jpg"
            alt="Pizza preparation"
            className="rounded-2xl shadow-lg"
          />
        </motion.div>

        {/* Text Side */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-red-600">
            Welcome to La Pizza
          </h2>
          <p className="text-lg leading-relaxed mb-4">
            At <span className="font-semibold">La Pizza</span>, every slice is
            crafted with passion and perfection. For over{" "}
            <span className="font-semibold">10 years</span>, we’ve been serving
            freshly baked pizzas made from hand-tossed dough, rich sauces, and
            the finest local ingredients.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            From our classic Margherita to gourmet creations, our menu is
            designed to satisfy every craving. Step inside and enjoy a cozy
            atmosphere where food, friends, and family come together.
          </p>
          <button className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl shadow-md transition">
            View Our Menu
          </button>
        </motion.div>
      </section>
    </div>
  );
};

export default About;
