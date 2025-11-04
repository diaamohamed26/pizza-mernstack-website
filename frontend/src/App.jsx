import { Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// 🌐 Layout Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// 🏠 Public Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Menu from "./pages/Menu";
import Blog from "./pages/Blog";
import Gallery from "./pages/Gallery";
import Auth from "./pages/Auth";
import Unauthorized from "./pages/Unauthorized";

// 👤 User Pages
import Profile from "./pages/Profile";
import Checkout from "./pages/Checkout";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import MyOrdersPage from "./pages/MyOrdersPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";

// 🧠 Admin Dashboard (with nested routes)
import AdminDashboard from "./pages/admin/AdminDashboard";

// 🔒 Protected Route Wrapper
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const location = useLocation();

  // 🧭 Hide Navbar & Footer on Admin routes
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="overflow-hidden bg-gray-50 min-h-screen">
      {/* 🌐 Show Navbar only on non-admin routes */}
      {!isAdminRoute && <Navbar />}

      {/* 🔔 Global Toast Notifications */}
      <Toaster position="top-right" reverseOrder={false} />

      {/* 🌀 Suspense Fallback for Lazy Components */}
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center text-lg font-medium">
            Loading...
          </div>
        }
      >
        <Routes>
          {/* 🌍 Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* 👤 User Protected Routes */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute role="user">
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute role="user">
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/wishlist"
            element={
              <ProtectedRoute role="user">
                <Wishlist />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <ProtectedRoute role="user">
                <Cart />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute role="user">
                <MyOrdersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/order-success"
            element={
              <ProtectedRoute role="user">
                <OrderSuccessPage />
              </ProtectedRoute>
            }
          />

          {/* 🧠 Admin Protected Routes */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Suspense>

      {/* 🌐 Show Footer only on non-admin routes */}
      {!isAdminRoute && <Footer />}
    </div>
  );
}

export default App;
