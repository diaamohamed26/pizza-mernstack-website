import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "../utils/axios";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";

function MyOrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user?._id) {
      console.log("⚠️ No user logged in yet");
      setLoading(false);
      return;
    }

    const fetchOrders = async () => {
      try {
        console.log("Fetching orders for user:", user._id);
        const res = await axios.get(`/orders/user/${user._id}`);
        console.log("Orders received:", res.data);
        setOrders(res.data);
      } catch (err) {
        console.error("❌ Error fetching orders:", err.response || err.message);
        toast.error("Failed to load your orders");
        setError(err.response?.data?.message || "Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-700 mb-4"></div>
        <p className="text-gray-600 text-lg font-medium">
          Loading your orders...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-red-500">
        <p className="text-lg font-semibold">{error}</p>
      </div>
    );
  }

  return (
    <main className="bg-gray-50 min-h-screen py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h1
          className="text-3xl font-bold text-gray-800 mb-10 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          My Orders 🧾
        </motion.h1>

        {orders.length === 0 ? (
          <motion.p
            className="text-gray-500 text-center text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            You have no orders yet. Go order some pizza 🍕!
          </motion.p>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <motion.div
                key={order._id}
                className="bg-white shadow-md rounded-xl p-6 border border-gray-100 hover:shadow-lg transition"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-gray-800">
                    Order #{order._id.slice(-6).toUpperCase()}
                  </h2>
                  <span className="text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleString()}
                  </span>
                </div>

                <div className="divide-y divide-gray-100">
                  {order.orderItems.map((item) => (
                    <div
                      key={item.product}
                      className="flex justify-between items-center py-2"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <span className="text-gray-700">{item.name}</span>
                      </div>
                      <span className="text-gray-700">
                        {item.qty} × ${item.price.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between mt-4 font-semibold text-gray-800">
                  <span>Total:</span>
                  <span>${order.totalPrice.toFixed(2)}</span>
                </div>

                <div className="text-sm text-gray-500 mt-1">
                  Payment: {order.paymentMethod}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default MyOrdersPage;
