// src/pages/GalleryPage.jsx
import { motion } from "framer-motion";
import g1 from "../assets/images/gallery/g1.jpg";
import g2 from "../assets/images/gallery/g2.jpg";
import g3 from "../assets/images/gallery/g3.jpg";
import g4 from "../assets/images/gallery/g4.jpg";
import g5 from "../assets/images/gallery/g5.jpg";
import Hero from "../assets/images/hero.jpg";

function GalleryPage() {
  const images = [
    { id: 1, src: g1, title: "Cheese Burst Pizza", desc: "Loaded with extra cheese for pizza lovers." },
    { id: 2, src: g2, title: "Pepperoni Pizza", desc: "Classic pepperoni with mozzarella & tomato sauce." },
    { id: 3, src: g3, title: "Veggie Delight", desc: "Fresh vegetables on a crispy crust." },
    { id: 4, src: g4, title: "BBQ Chicken Pizza", desc: "Smoky BBQ chicken with onions & peppers." },
    { id: 5, src: g5, title: "Margherita Classic", desc: "Traditional Italian style with fresh basil." },
  ];

  return (
    <main className="bg-gray-50">
      {/* Hero Section */}
      <section
        className="h-[60vh] bg-cover bg-center flex items-center justify-center relative"
        style={{
          backgroundImage: `url(${Hero})`,
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <motion.h1
          className="relative text-4xl md:text-5xl font-bold text-white z-10"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Our Pizza Gallery 🍕
        </motion.h1>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((item, index) => (
              <motion.div
                key={item.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.03 }}
              >
                {/* Image with motion hover effect */}
                <motion.img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-64 object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                />

                {/* Content */}
                <motion.div
                  className="p-6"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
                >
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default GalleryPage;
