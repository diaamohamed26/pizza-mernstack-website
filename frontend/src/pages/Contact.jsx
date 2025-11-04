import { useState } from "react";
import { motion } from "framer-motion";
import axios from "../utils/axios"; // baseURL: "http://localhost:5000/api"
import Hero from "../assets/images/hero.jpg";
import { toast } from "react-hot-toast";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Frontend validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return toast.error("Please fill in all fields.");
    }

    // Show loading toast
    toast.loading("Sending your message...", { id: "sendMsg" });
    setLoading(true);

    try {
      await axios.post("/contact", formData);
      toast.success("Message sent successfully!", { id: "sendMsg" });
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Try again.", { id: "sendMsg" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-gray-50">
      {/* Hero Section */}
      <section
        className="h-[60vh] bg-cover bg-center flex items-center justify-center relative"
        style={{ backgroundImage: `url(${Hero})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <h1 className="relative text-4xl md:text-5xl font-bold text-white z-10">
          Contact Us 📞
        </h1>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-xl shadow-md"
          >
            <h2 className="text-2xl font-bold text-red-600 mb-6">Get in Touch</h2>
            <p className="text-gray-600 mb-6">
              Have a question, feedback, or want to book a table? Reach out to us and we’ll get back to you as soon as possible.
            </p>
            <ul className="space-y-4 text-gray-700">
              <li><strong>📍 Address:</strong> 123 Pizza Street, Food City</li>
              <li><strong>📞 Phone:</strong> +1 234 567 890</li>
              <li><strong>📧 Email:</strong> contact@pizzarestaurant.com</li>
              <li><strong>🕒 Hours:</strong> Mon-Sun, 10:00 AM – 11:00 PM</li>
            </ul>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-xl shadow-md"
          >
            <h2 className="text-2xl font-bold text-red-600 mb-6">Send Us a Message</h2>
            <div className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-red-500 outline-none"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-red-500 outline-none"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-red-500 outline-none"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <motion.button
                type="submit"
                className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
              </motion.button>
            </div>
          </motion.form>
        </div>
      </section>
    </main>
  );
}

export default ContactPage;
