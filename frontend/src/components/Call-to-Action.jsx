import { motion } from "framer-motion";
import pizzaBg from "../assets/images/hero.jpg";

function CTABanner() {
  return (
    <section
      className="relative bg-cover  py-20 text-white"
      style={{ backgroundImage: `url(${pizzaBg})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0"></div>

      {/* Content */}
      <div className="relative max-w-4xl mx-auto text-center px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-6"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Hungry? Get Your Pizza Delivered Hot & Fresh 🍕
        </motion.h2>
        <motion.p
          className="text-lg mb-8 text-gray-200"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Order now and enjoy authentic Italian flavors right at your doorstep.
        </motion.p>

        <motion.div
          className="flex justify-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <a
            href="/menu"
            className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg font-semibold shadow-md transition"
          >
            View Menu
          </a>
          <a
            href="/checkout"
            className="bg-white text-red-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold shadow-md transition"
          >
            Order Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default CTABanner;
