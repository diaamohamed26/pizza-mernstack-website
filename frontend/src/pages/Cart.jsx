import { motion } from "framer-motion";
import Hero from "../assets/images/hero.jpg";
import { useCart } from "../context/CartContext";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function CartPage() {
  const { cart, removeFromCart, updateQuantity, loading } = useCart();
  const navigate = useNavigate();

  // ✅ Safe total price calculation
  const totalPrice = cart.reduce(
    (acc, item) => acc + (item.quantity || 0) * (item.pizzaId?.price || 0),
    0
  );

  // ✅ Handle quantity change
  const handleQuantityChange = async (pizzaId, quantity) => {
    if (quantity < 1) return;
    try {
      await updateQuantity(pizzaId, quantity);
      toast.success("Cart updated ✅");
    } catch (err) {
      toast.error("Failed to update quantity");
      console.error(err);
    }
  };

  // ✅ Handle remove
  const handleRemove = async (pizzaId) => {
    try {
      await removeFromCart(pizzaId);
      toast("Removed from cart 🗑️");
    } catch (err) {
      toast.error("Failed to remove item");
      console.error(err);
    }
  };

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* 🏞 Hero Section */}
      <section
        className="h-[50vh] bg-cover bg-center flex items-center justify-center relative"
        style={{ backgroundImage: `url(${Hero})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <h1 className="relative text-4xl md:text-5xl font-bold text-white z-10">
          Your Cart 🛒
        </h1>
      </section>

      {/* 🛍 Cart Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <p className="text-center text-gray-700 animate-pulse">
              Loading cart...
            </p>
          ) : cart.length === 0 ? (
            <div className="text-center">
              <p className="text-gray-700 text-lg mb-6">
                Your cart is empty. 🛒
              </p>
              <button
                onClick={() => navigate("/")}
                className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
              >
                Continue Shopping →
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-red-600 mb-8 text-center">
                Items in Your Cart
              </h2>

              {/* 🧩 Cart Items */}
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                {cart.map((item, index) => {
                  const pizza = item.pizzaId || {};

                  return (
                    <motion.div
                      key={item._id || pizza._id || index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition duration-300"
                    >
                      {/* 🍕 Image */}
                      <img
                        src={
                          pizza.image
                            ? pizza.image.startsWith("http")
                              ? pizza.image
                              : `http://localhost:5000${pizza.image}`
                            : "/placeholder.png"
                        }
                        alt={pizza.name || "Pizza"}
                        className="w-full h-56 object-cover"
                        onError={(e) => (e.target.src = "/placeholder.png")}
                      />

                      {/* 🧾 Info */}
                      <div className="p-5">
                        <h3 className="text-xl font-semibold text-gray-800">
                          {pizza.name}
                        </h3>
                        <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                          {pizza.description}
                        </p>

                        <div className="flex justify-between items-center mt-4">
                          <span className="text-lg font-bold text-red-600">
                            ${pizza.price?.toFixed(2)}
                          </span>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() =>
                                handleQuantityChange(
                                  pizza._id,
                                  item.quantity - 1
                                )
                              }
                              className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 text-lg font-bold flex items-center justify-center"
                            >
                              −
                            </button>
                            <span className="text-gray-700 font-medium">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                handleQuantityChange(
                                  pizza._id,
                                  item.quantity + 1
                                )
                              }
                              className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 text-lg font-bold flex items-center justify-center"
                            >
                              +
                            </button>
                          </div>

                          <button
                            onClick={() => handleRemove(pizza._id)}
                            className="bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700 transition"
                          >
                            Remove
                          </button>
                        </div>

                        {/* Subtotal */}
                        <div className="mt-4 text-right font-semibold text-gray-800">
                          Subtotal:{" "}
                          <span className="text-red-600">
                            ${(pizza.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* 💰 Summary */}
              <div className="mt-12 text-right">
                <p className="text-2xl font-bold text-gray-800">
                  Total:{" "}
                  <span className="text-red-600">
                    ${totalPrice.toFixed(2)}
                  </span>
                </p>

                <div className="mt-6 flex flex-wrap justify-end gap-4">
                  <button
                    onClick={() => navigate("/menu")}
                    className="bg-gray-300 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-400 transition"
                  >
                    ← Continue Shopping
                  </button>
                  <button
                    onClick={() => navigate("/checkout")} 
                    disabled={cart.length === 0}
                    className={`px-6 py-3 rounded-lg text-lg font-semibold text-white transition ${
                      cart.length === 0
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-red-600 hover:bg-red-700"
                    }`}
                  >
                    Proceed to Checkout →
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default CartPage;
