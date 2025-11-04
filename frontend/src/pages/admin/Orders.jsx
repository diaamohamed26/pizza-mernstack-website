import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import { FaUser, FaEnvelope, FaPizzaSlice, FaDollarSign } from "react-icons/fa";

export default function Orders() {
  const { user, isAdmin, logout, loading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("/admin/orders"); // Axios default header includes token
        setOrders(res.data);
      } catch (err) {
        console.error("❌ fetchOrders error:", err.response?.data || err.message);
        if (err.response?.status === 401) logout();
      } finally {
        setFetching(false);
      }
    };

    if (isAdmin && !loading) fetchOrders();
  }, [isAdmin, loading, logout]);

  if (loading || fetching)
    return (
      <div className="text-center mt-10 text-gray-600 animate-pulse font-medium">
        Loading orders...
      </div>
    );

  if (!isAdmin)
    return (
      <div className="text-center mt-10 text-red-500 font-semibold">
        Access denied. Admins only.
      </div>
    );

  return (
    <div className="p-6 bg-yellow-50 min-h-screen space-y-6">
      <h1 className="text-4xl font-bold text-center text-yellow-700 flex items-center justify-center">
        <FaPizzaSlice className="mr-2" /> Pizza Orders Dashboard
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.length === 0 ? (
          <p className="col-span-full text-center text-gray-500">No orders found.</p>
        ) : (
          orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-2xl shadow-lg p-5 hover:shadow-2xl transition duration-300 flex flex-col"
            >
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold text-lg text-gray-700">
                  Order #{order._id.slice(-5)}
                </h2>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    order.status === "delivered"
                      ? "bg-green-100 text-green-800"
                      : order.status === "preparing"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="flex items-center mb-1 text-gray-600">
                <FaUser className="mr-2 text-yellow-500" /> 
                <span className="font-medium mr-1">Customer:</span> {order.user?.name}
              </div>
              <div className="flex items-center mb-1 text-gray-600">
                <FaEnvelope className="mr-2 text-blue-500" /> 
                <span className="font-medium mr-1">Email:</span> {order.user?.email}
              </div>
              <div className="flex items-center mb-1 text-gray-600">
                <FaPizzaSlice className="mr-2 text-red-500" /> 
                <span className="font-medium mr-1">Pizza(s):</span> {order.items?.map((i) => i.name).join(", ")}
              </div>
              <div className="flex items-center mb-4 text-gray-600">
                <FaDollarSign className="mr-2 text-green-500" /> 
                <span className="font-medium mr-1">Total:</span> ${order.totalPrice.toFixed(2)}
              </div>

              <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg transition">
                View Details
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
