import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ role, children }) => {
  const { user, loading } = useAuth();

  // 1️⃣ Show loading fallback while auth is loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  // 2️⃣ If no user, redirect to auth page
  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  // 3️⃣ Check role (optional)
  if (role && user.role !== role) {
    return <Navigate to="/unauthorized" replace />;
  }

  // 4️⃣ Everything okay, render children
  return children;
};

export default ProtectedRoute;
