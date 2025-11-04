import { motion } from "framer-motion";
import chef from "../assets/images/about.jpg";

function AboutSection() {
  return (
    <section className="py-16 bg-gray-50" id="about">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Chef Image */}
        <motion.img
          src={chef}
          alt="Our Chef"
          className="rounded-2xl shadow-lg"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        />

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold text-red-600 mb-4">About Us</h2>
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            At <span className="font-semibold">PizzaMania</span>, we’ve been
            serving freshly baked pizzas with love and passion. Our chef
            brings authentic Italian flavors with a modern twist—making
            every slice unforgettable.
          </p>
          <motion.a
            href="/about"
            className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Learn More
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutSection;
