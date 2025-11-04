import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import Hero from "../assets/images/hero.jpg";
import axios from "../utils/axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function CheckoutPage() {
  const { cart, fetchCart } = useCart();
  const { user, accessToken } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // 🧾 Calculate totals safely
  const subtotal = cart?.reduce(
    (sum, item) => sum + item.pizzaId.price * item.quantity,
    0
  );
  const delivery = 3.0;
  const total = subtotal + delivery;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please log in to complete checkout");
      return;
    }

    if (!cart || cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    const orderData = {
      orderItems: cart.map((item) => ({
        name: item.pizzaId.name,
        qty: item.quantity,
        price: item.pizzaId.price,
        image: item.pizzaId.image,
        product: item.pizzaId._id,
      })),
      shippingAddress: {
        fullName: form.fullName,
        address: form.address,
        city: "Cairo",
        postalCode: "12345",
        country: "Egypt",
      },
      paymentMethod: "Cash on Delivery",
      itemsPrice: subtotal,
      shippingPrice: delivery,
      totalPrice: total,
    };

    try {
      setLoading(true);

      const res = await axios.post("/orders", orderData, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      toast.success("✅ Order placed successfully!");
      console.log("Order created:", res.data);

      fetchCart(); // refresh cart after order
      navigate("/order-success"); // redirect to success page
    } catch (err) {
      console.error("Order Error:", err);
      toast.error("❌ Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-gray-50">
      {/* 🖼 Hero Section */}
      <section
        className="h-[60vh] bg-cover bg-center flex items-center justify-center relative"
        style={{ backgroundImage: `url(${Hero})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <motion.h1
          className="relative text-4xl md:text-5xl font-bold text-white z-10"
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Checkout 🛒
        </motion.h1>
      </section>

      {/* 🧾 Checkout Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* 🧍 Billing Form */}
          <motion.div
            className="bg-white rounded-xl shadow-md p-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Billing Details
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Full Name
                </label>
                <input
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Phone Number
                </label>
                <input
                  name="phone"
                  type="text"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                  placeholder="+20 123 456 7890"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Address
                </label>
                <textarea
                  name="address"
                  rows="3"
                  value={form.address}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-500 outline-none"
                  placeholder="123 Pizza Street, Cairo"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium transition ${
                  loading ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                {loading ? "Processing..." : "Place Order"}
              </button>
            </form>
          </motion.div>

          {/* 🛒 Order Summary */}
          <motion.div
            className="bg-white rounded-xl shadow-md p-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Order Summary
            </h2>

            <div className="space-y-4">
              {!cart || cart.length === 0 ? (
                <p className="text-gray-500">Your cart is empty.</p>
              ) : (
                cart.map((item) => (
                  <div
                    key={item._id}
                    className="flex justify-between border-b pb-2"
                  >
                    <span>{item.pizzaId.name}</span>
                    <span>
                      ${item.pizzaId.price.toFixed(2)} × {item.quantity}
                    </span>
                  </div>
                ))
              )}

              {/* Totals */}
              <div className="flex justify-between font-semibold pt-4">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>${delivery.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t pt-3">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

export default CheckoutPage;
