import { Bell, Home } from "lucide-react"; // add Home icon
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const AdminTopbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

  // Redirect to public home page
  const goToHome = () => {
    navigate("/"); // assuming "/" is your public home route
  };

  return (
    <header className="h-16 bg-gradient-to-r from-yellow-400 via-red-500 to-red-600 shadow-md flex items-center justify-between px-6 fixed top-0 left-64 right-0 z-40">
      {/* 🍕 Title */}
      <h2 className="text-xl font-bold text-white tracking-wide cursor-pointer" onClick={goToHome}>
        🍕 Admin Dashboard
      </h2>

      {/* Right Side */}
      <div className="flex items-center gap-5">
        {/* 🏠 Home Icon */}
        <button
          onClick={goToHome}
          className="text-white hover:text-yellow-200 transition-colors duration-200"
        >
          <Home size={22} />
        </button>

        {/* 🔔 Notifications */}
        <div className="relative">
          <Bell
            className="text-white cursor-pointer hover:text-yellow-200 transition-colors duration-200"
            size={22}
          />
          <span className="absolute -top-1 -right-1 bg-yellow-300 text-red-600 text-xs font-bold px-1.5 py-0.5 rounded-full">
            3
          </span>
        </div>

        {/* 👤 Admin Photo */}
        <div className="flex items-center gap-3">
          <img
            src={
              user?.profileImage
                ? `${BASE_URL}${user.profileImage}`
                : `${BASE_URL}/uploads/profile/admin.jpg`
            }
            alt="Admin Avatar"
            className="w-10 h-10 rounded-full object-cover border-2 border-yellow-200 shadow-md"
          />
          <span className="text-white font-semibold text-sm">
            {user?.name || "Admin"}
          </span>
        </div>

        {/* 🚪 Logout */}
        <button
          onClick={logout}
          className="bg-yellow-200 hover:bg-white text-red-600 font-semibold px-3 py-1 rounded-lg transition-all duration-200"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default AdminTopbar;
