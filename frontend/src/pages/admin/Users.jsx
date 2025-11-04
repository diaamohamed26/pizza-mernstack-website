import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../../utils/axios";
import { toast } from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import { FaUserShield, FaUser, FaTrashAlt } from "react-icons/fa";

export default function Users() {
  const { logout } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingUser, setDeletingUser] = useState(null);

  // Fetch all users
  const fetchUsers = async () => {
    try {
      const res = await API.get("/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      if (err.response?.status === 401) logout();
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  // Toggle admin role
  const toggleAdmin = async (id, role) => {
    try {
      const res = await API.put(`/admin/users/${id}`, {
        role: role === "admin" ? "user" : "admin",
      });
      toast.success("User role updated");
      setUsers(users.map((u) => (u._id === id ? res.data : u)));
    } catch (err) {
      console.error(err);
      toast.error("Failed to update role");
    }
  };

  // Delete user
  const handleDelete = async (id) => {
    try {
      await API.delete(`/admin/users/${id}`);
      toast.success("User deleted successfully");
      setUsers(users.filter((u) => u._id !== id));
      setDeletingUser(null);
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete user");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading)
    return (
      <div className="text-center mt-10 animate-pulse text-gray-600 font-medium">
        Loading users...
      </div>
    );

  return (
    <div className="p-6 bg-yellow-50 min-h-screen space-y-6">
      <h1 className="text-4xl font-bold text-center text-yellow-700 flex items-center justify-center">
        👥 User Management Dashboard
      </h1>

      {users.length === 0 ? (
        <div className="text-center text-gray-500 mt-10">
          No users found 😢
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user, index) => (
            <motion.div
              key={user._id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-2xl shadow-lg p-5 hover:shadow-2xl transition flex flex-col"
            >
              {/* Name and Role */}
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-lg font-semibold text-gray-800">
                  {user.name || "Unnamed User"}
                </h2>
                <span
                  className={`flex items-center gap-1 text-sm font-medium px-3 py-1 rounded-full ${
                    user.role === "admin"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {user.role === "admin" ? (
                    <FaUserShield className="text-yellow-600" />
                  ) : (
                    <FaUser className="text-gray-500" />
                  )}
                  {user.role}
                </span>
              </div>

              {/* Email */}
              <p className="text-gray-600 text-sm mb-3 break-words">
                📧 {user.email}
              </p>

              {/* Buttons */}
              <div className="flex gap-2 mt-auto">
                <button
                  onClick={() => toggleAdmin(user._id, user.role)}
                  className={`flex-1 py-2 rounded-lg text-white font-medium transition ${
                    user.role === "admin"
                      ? "bg-yellow-500 hover:bg-yellow-600"
                      : "bg-green-500 hover:bg-green-600"
                  }`}
                >
                  {user.role === "admin" ? "Remove Admin" : "Make Admin"}
                </button>

                <button
                  onClick={() => setDeletingUser(user)}
                  className="flex items-center justify-center gap-1 flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-medium transition"
                >
                  <FaTrashAlt /> Delete
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingUser && (
        <div
          onClick={() => setDeletingUser(null)}
          className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white p-6 rounded-2xl shadow-xl w-96 text-center"
          >
            <h2 className="text-lg font-semibold text-gray-800 mb-3">
              Confirm Delete
            </h2>
            <p className="text-gray-600 mb-5">
              Are you sure you want to delete{" "}
              <strong>{deletingUser.name}</strong>?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setDeletingUser(null)}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deletingUser._id)}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
