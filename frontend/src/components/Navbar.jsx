import { useState, useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaBars, FaTimes, FaRegHeart } from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const { user, loading } = useAuth();
  const { cart } = useCart();
  const { wishlist } = useWishlist();

  // Sticky navbar effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Disable body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen]);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Menu", path: "/menu" },
    { name: "Blog", path: "/blog" },
    { name: "Gallery", path: "/gallery" },
    { name: "Checkout", path: "/checkout" },
    { name: "Contact", path: "/contact" },
  ];

  if (loading) {
    return (
      <div className="fixed top-0 left-0 w-full p-4 bg-white shadow-md flex justify-between items-center z-50">
        <div className="w-24 h-6 bg-gray-200 rounded"></div>
        <div className="w-24 h-6 bg-gray-200 rounded"></div>
      </div>
    );
  }

  return (
    <motion.nav
      initial={{ backgroundColor: "rgba(255,255,255,0)" }}
      animate={{
        backgroundColor: scrolled ? "rgba(255,255,255,1)" : "rgba(255,255,255,0)",
        color: scrolled ? "#1f2937" : "#ffffff",
        boxShadow: scrolled ? "0 2px 10px rgba(0,0,0,0.1)" : "none",
      }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <h1
          className="text-2xl font-bold cursor-pointer text-red-600"
          onClick={() => navigate("/")}
        >
          PIZZA
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 items-center">
          {links.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `transition hover:text-red-600 ${
                    isActive ? "font-semibold underline text-red-600" : ""
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}

          {/* Wishlist */}
          <li>
            <div
              className="relative cursor-pointer"
              onClick={() => navigate("/wishlist")}
            >
              <FaRegHeart className="text-2xl hover:text-red-600 transition" />
              {wishlist?.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full animate-pulse">
                  {wishlist.length}
                </span>
              )}
            </div>
          </li>

          {/* Cart */}
          <li>
            <div
              className="relative cursor-pointer"
              onClick={() => navigate("/cart")}
            >
              <MdOutlineShoppingCart className="text-2xl hover:text-red-600 transition" />
              {cart?.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full animate-pulse">
                  {cart.length}
                </span>
              )}
            </div>
          </li>

          {/* User Dropdown */}
          {user ? (
            <li className="relative" ref={dropdownRef}>
              <div
                className="relative cursor-pointer"
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                {user.profileImage ? (
                  <img
                    src={
                      user.profileImage.startsWith("http")
                        ? user.profileImage
                        : `http://localhost:5000${user.profileImage}`
                    }
                    alt="avatar"
                    className="w-9 h-9 rounded-full border-2 border-gray-300 object-cover"
                  />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center text-white font-bold">
                    {user.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                )}

                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      className="absolute right-0 text-black mt-2 w-48 bg-white shadow-lg rounded-lg border z-50 overflow-hidden"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <button
                        onClick={() => {
                          navigate("/profile");
                          setDropdownOpen(false);
                        }}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        Profile
                      </button>
                      {user.role === "admin" && (
                        <button
                          onClick={() => {
                            navigate("/admin");
                            setDropdownOpen(false);
                          }}
                          className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                        >
                          Admin Dashboard
                        </button>
                      )}
                      <button
                        onClick={() => {
                          localStorage.removeItem("user");
                          localStorage.removeItem("accessToken");
                          window.location.reload();
                        }}
                        className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </li>
          ) : (
            <li>
              <NavLink
                to="/auth"
                className="flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700 transition"
              >
                Login
              </NavLink>
            </li>
          )}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl focus:outline-none"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Fullscreen Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
            className="fixed top-0 left-0 w-full h-200  bg-white flex flex-col items-center justify-center space-y-6 pb-30 z-50"
          >
            <button
              className="absolute top-5 right-5 text-3xl text-gray-700"
              onClick={() => setIsOpen(false)}
            >
              <FaTimes />
            </button>

            <h2 className="text-3xl font-bold text-red-600 mb-4">Menu</h2>

            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-lg text-gray-800 hover:text-red-600 font-semibold"
              >
                {link.name}
              </NavLink>
            ))}

            <div className="flex gap-6 mt-6 text-black">
              {/* Wishlist */}
              <div
                className="relative cursor-pointer"
                onClick={() => {
                  navigate("/wishlist");
                  setIsOpen(false);
                }}
              >
                <FaRegHeart className="text-3xl hover:text-red-600 transition" />
                {wishlist?.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {wishlist.length}
                  </span>
                )}
              </div>

              {/* Cart */}
              <div
                className="relative cursor-pointer"
                onClick={() => {
                  navigate("/cart");
                  setIsOpen(false);
                }}
              >
                <MdOutlineShoppingCart className="text-3xl hover:text-red-600 transition" />
                {cart?.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {cart.length}
                  </span>
                )}
              </div>
            </div>

            {/* User Actions */}
            {user ? (
              <div className="mt-6 text-center">
                <p className="text-gray-700 mb-2 font-medium">Hi, {user.name}</p>
                <button
                  onClick={() => {
                    navigate("/profile");
                    setIsOpen(false);
                  }}
                  className="block w-40 mx-auto py-2 bg-gray-200 hover:bg-gray-300 rounded-lg"
                >
                  Profile
                </button>
                {user.role === "admin" && (
                  <button
                    onClick={() => {
                      navigate("/admin");
                      setIsOpen(false);
                    }}
                    className="block w-40 mx-auto mt-2 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg"
                  >
                    Admin Dashboard
                  </button>
                )}
                <button
                  onClick={() => {
                    localStorage.removeItem("user");
                    localStorage.removeItem("accessToken");
                    window.location.reload();
                  }}
                  className="block w-40 mx-auto mt-2 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Logout
                </button>
              </div>
            ) : (
              <NavLink
                to="/auth"
                onClick={() => setIsOpen(false)}
                className="mt-6 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition"
              >
                Login
              </NavLink>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
