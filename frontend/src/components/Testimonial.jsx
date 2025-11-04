import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import c1 from "../assets/images/testimonial/1.jpg";
import c2 from "../assets/images/testimonial/2.jpg";
import c3 from "../assets/images/testimonial/3.jpg";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    review:
      "Best pizza in town! The crust is crispy, the toppings are fresh, and the flavors are unbeatable.",
    rating: 5,
    image: c1,
  },
  {
    id: 2,
    name: "Michael Lee",
    review:
      "Amazing service and delicious pizza. My kids love the pepperoni feast!",
    rating: 4,
    image: c2,
  },
  {
    id: 3,
    name: "Emily Carter",
    review:
      "I’m obsessed with their BBQ Chicken pizza! It’s always perfectly cooked and full of flavor.",
    rating: 5,
    image: c3,
  },
];

// ⭐ Helper: render stars
function renderStars(rating) {
  return [...Array(5)].map((_, i) => (
    <FaStar
      key={i}
      className={i < rating ? "text-yellow-400" : "text-gray-300"}
    />
  ));
}

function Testimonials() {
  return (
    <section className="py-16 bg-gray-50" id="testimonials">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <motion.h2
          className="text-3xl font-bold text-center text-red-600 mb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          ❤️ What Our Customers Say
        </motion.h2>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              {/* Customer Image */}
              <img
                src={t.image}
                alt={t.name}
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              />

              {/* Stars */}
              <div className="flex justify-center mb-3">{renderStars(t.rating)}</div>

              {/* Review */}
              <p className="text-gray-600 italic text-center mb-4">
                “{t.review}”
              </p>

              {/* Name */}
              <h4 className="text-lg font-semibold text-center text-gray-800">
                {t.name}
              </h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
