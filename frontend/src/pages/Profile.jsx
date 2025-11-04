import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import API from "../utils/axios";
import Hero from "../assets/images/hero.jpg";

function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    password: "",
    confirmPassword: "",
    profileImage: null,
  });
  const [previewImage, setPreviewImage] = useState(
    user?.profileImage
      ? `${import.meta.env.VITE_API_BASE_URL || "http://localhost:5000"}${user.profileImage}`
      : "/default-avatar.png"
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Update preview if user changes
  useEffect(() => {
    if (user?.profileImage) {
      setPreviewImage(
        `${import.meta.env.VITE_API_BASE_URL || "http://localhost:5000"}${user.profileImage}`
      );
    }
  }, [user]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "profileImage" && files[0]) {
      const file = files[0];

      // Client-side file type validation
      const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif"];
      if (!allowedTypes.includes(file.type)) {
        setError("❌ Invalid file type. Only JPG, PNG, GIF allowed.");
        return;
      }

      // Client-side file size validation
      const maxSize = 2 * 1024 * 1024; // 2MB
      if (file.size > maxSize) {
        setError("❌ File is too large. Max 2MB allowed.");
        return;
      }

      setFormData({ ...formData, profileImage: file });
      setPreviewImage(URL.createObjectURL(file));
      setError(""); // clear previous errors
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    if (formData.password && formData.password !== formData.confirmPassword) {
      setError("❌ Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const uploadData = new FormData();
      uploadData.append("name", formData.name);
      uploadData.append("email", formData.email);
      if (formData.password) uploadData.append("password", formData.password);
      if (formData.profileImage) uploadData.append("photo", formData.profileImage);

      const { data } = await API.put("/auth/profile", uploadData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      updateUser(data.user);
      setSuccess("✅ Profile updated successfully!");
    } catch (err) {
      console.error("Profile update error:", err);
      setError(
        err.response?.data?.message ||
          "❌ Failed to update profile. Please check file type/size or try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section
        className="h-[50vh] bg-cover bg-center flex items-center justify-center relative"
        style={{ backgroundImage: `url(${Hero})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <motion.h1
          className="relative text-4xl md:text-5xl font-bold text-white z-10"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Profile 👤
        </motion.h1>
      </section>

      {/* Profile Form */}
      <section className="py-16 px-4">
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <motion.h2
            className="text-2xl font-bold text-center text-red-600 mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            Update Your Information
          </motion.h2>

          {/* Error / Success Messages */}
          {error && (
            <motion.p
              className="text-red-600 text-center mb-4 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {error}
            </motion.p>
          )}
          {success && (
            <motion.p
              className="text-green-600 text-center mb-4 font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {success}
            </motion.p>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Profile Image */}
            <div className="flex flex-col items-center gap-3">
              <motion.img
                src={previewImage}
                alt="Profile"
                className="w-28 h-28 rounded-full object-cover border-4 border-red-500 shadow-md"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              />
              <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 text-sm px-4 py-1 rounded-lg transition">
                Change Photo
                <input
                  type="file"
                  name="profileImage"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    setError(""); // clear previous errors
                    handleChange(e);
                  }}
                />
              </label>
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                New Password (optional)
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:outline-none"
              />
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition disabled:bg-red-400 mt-4"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {loading ? "Updating..." : "Update Profile"}
            </motion.button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default ProfilePage;
