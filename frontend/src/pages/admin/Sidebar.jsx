import { NavLink } from "react-router-dom";
import { LayoutDashboard, ShoppingBag, Users, Package } from "lucide-react";

const Sidebar = () => {
  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/admin" },
    { name: "Orders", icon: <ShoppingBag size={20} />, path: "/admin/orders" },
    { name: "Products", icon: <Package size={20} />, path: "/admin/products" },
    { name: "Users", icon: <Users size={20} />, path: "/admin/users" },
  ];

  return (
    <aside className="w-64 h-screen bg-gradient-to-b from-red-500 via-yellow-400 to-red-600 text-white flex flex-col fixed left-0 top-0 shadow-lg z-50">
      {/* Logo / Title */}
      <div className="p-6 text-3xl font-bold border-b border-white/30 text-yellow-50">
        🍕 Pizza Admin
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 hover:bg-yellow-300 hover:text-red-700 ${
                isActive
                  ? "bg-yellow-300 text-red-700 font-semibold shadow-lg"
                  : "text-white font-medium"
              }`
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer / Logout */}
      <div className="p-4 border-t border-white/30">
        <button
          className="w-full flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-red-700 hover:text-yellow-200 transition-all duration-200 font-semibold"
          onClick={() => {
            localStorage.clear();
            window.location.href = "/auth"; // redirect to login
          }}
        >
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
