import React, { useEffect, useState } from "react";
import API from "../../utils/axios";
import { useAuth } from "../../context/AuthContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { FaUsers, FaBox, FaShoppingCart, FaDollarSign, FaPizzaSlice } from "react-icons/fa";

function DashboardHome() {
  const { accessToken, logout, user, setUser } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalSales: 0,
  });
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await API.get("/admin/dashboard", {
          headers: { Authorization: `Bearer ${accessToken}` },
        });

        if (data?.data) {
          // Stats
          setStats({
            totalUsers: data.data.totalUsers,
            totalProducts: data.data.totalProducts,
            totalOrders: data.data.totalOrders,
            totalSales: data.data.totalSales,
          });

          // Admin profile
          if (data.data.admin) setUser(data.data.admin);

          // Recent orders
          if (data.data.recentOrders) setOrders(data.data.recentOrders);
        }
      } catch (err) {
        if (err.response?.status === 403 || err.response?.status === 401) {
          logout();
        } else {
          setError("Failed to load dashboard data.");
        }
      } finally {
        setLoading(false);
      }
    };

    if (accessToken) fetchDashboard();
  }, [accessToken, logout, setUser]);

  const chartData = [
    { name: "Users", value: stats.totalUsers },
    { name: "Products", value: stats.totalProducts },
    { name: "Orders", value: stats.totalOrders },
    { name: "Sales", value: stats.totalSales },
  ];

  if (loading)
    return (
      <div className="flex items-center justify-center h-64 text-gray-600">
        <div className="animate-pulse text-lg font-medium">Loading dashboard...</div>
      </div>
    );

  if (error) return <div className="text-red-500 text-center mt-6">{error}</div>;

  return (
    <div className="p-6 space-y-8 bg-yellow-50 min-h-screen">
      <h1 className="text-4xl font-bold text-center text-yellow-700 mb-6 flex items-center justify-center">
        <FaPizzaSlice className="mr-2" /> Pizza Admin Dashboard
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <PizzaStatCard title="Users" value={stats.totalUsers} icon={<FaUsers />} color="from-red-400 to-red-600" />
        <PizzaStatCard title="Products" value={stats.totalProducts} icon={<FaBox />} color="from-green-400 to-green-600" />
        <PizzaStatCard title="Orders" value={stats.totalOrders} icon={<FaShoppingCart />} color="from-yellow-400 to-yellow-600" />
        <PizzaStatCard title="Sales" value={`$${stats.totalSales}`} icon={<FaDollarSign />} color="from-orange-400 to-orange-600" />
      </div>

      {/* Bar Chart */}
      <div className="bg-white rounded-2xl shadow-md p-6 mt-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 flex items-center">
          <FaPizzaSlice className="mr-2 text-yellow-500" /> Business Overview
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fill: "#555" }} />
            <YAxis tick={{ fill: "#555" }} />
            <Tooltip />
            <Bar dataKey="value" radius={[8, 8, 0, 0]} fill="#f59e0b" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Pizza Orders */}
      <div>
        <h2 className="text-2xl font-semibold mb-4 text-gray-800 flex items-center">
          <FaPizzaSlice className="mr-2 text-yellow-500" /> Recent Pizza Orders
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.length === 0 ? (
            <p className="col-span-full text-gray-500">No recent orders.</p>
          ) : (
            orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-2xl shadow-lg p-5 hover:shadow-2xl transition duration-300 flex flex-col"
              >
                <img
                  src={order.items?.[0]?.image || "/pizza-placeholder.png"}
                  alt="Pizza"
                  className="h-40 w-full object-cover rounded-xl mb-3"
                />
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-gray-700">
                    {order.user?.name || "Customer"}
                  </h3>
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
                <p className="text-gray-600 mb-2">
                  <span className="font-medium">Pizza(s): </span>
                  {order.items?.map((item) => item.name).join(", ")}
                </p>
                <p className="text-gray-600 mb-4">
                  <span className="font-medium">Total: </span>${order.totalPrice.toFixed(2)}
                </p>
                <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg transition">
                  View Details
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function PizzaStatCard({ title, value, icon, color }) {
  return (
    <div
      className={`shadow-lg rounded-2xl p-6 text-white bg-gradient-to-r ${color} transform hover:scale-105 transition-transform duration-300 flex flex-col items-center justify-center`}
    >
      <div className="text-3xl mb-2">{icon}</div>
      <h3 className="text-sm font-medium opacity-90">{title}</h3>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
}

export default DashboardHome;
