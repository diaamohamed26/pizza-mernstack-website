import { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState("");
  const [loading, setLoading] = useState(true);

  // Load user & token from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("accessToken");

    if (storedUser && storedToken) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setAccessToken(storedToken);
        localStorage.setItem("role", parsedUser.role);
      } catch (err) {
        console.error("❌ Failed to parse stored user:", err);
        localStorage.removeItem("user");
        localStorage.removeItem("accessToken");
        localStorage.removeItem("role");
      }
    }

    setLoading(false);
  }, []);

  // Configure Axios defaults whenever token changes
  useEffect(() => {
    axios.defaults.baseURL =
      import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
    axios.defaults.headers.common["Content-Type"] = "application/json";

    if (accessToken) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }
  }, [accessToken]);

  // Login handler
  const login = useCallback((userData, token) => {
    setUser(userData);
    setAccessToken(token);
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("accessToken", token);
    localStorage.setItem("role", userData.role);

    // Redirect based on role
    window.location.href = userData.role === "admin" ? "/admin" : "/";
  }, []);

  // Logout handler
  const logout = useCallback(() => {
    setUser(null);
    setAccessToken("");
    localStorage.removeItem("user");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("role");
    window.location.href = "/auth";
  }, []);

  // Refresh token logic
  const refreshAccessToken = useCallback(async () => {
    if (!accessToken) return;

    try {
      const { data } = await axios.post("/auth/refresh", { token: accessToken });

      if (data?.accessToken) {
        setAccessToken(data.accessToken);
        localStorage.setItem("accessToken", data.accessToken);
        console.log("🔄 Token refreshed successfully");
      }
    } catch (err) {
      console.error("❌ Token refresh failed:", err.response?.data || err.message);
      logout();
    }
  }, [accessToken, logout]);

  // Update user (e.g., after profile/photo update)
  const updateUser = useCallback((updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
    if (updatedUser.role) {
      localStorage.setItem("role", updatedUser.role);
    }
  }, []);

  // Auto refresh token every 10 minutes
  useEffect(() => {
    if (!accessToken) return;
    const interval = setInterval(refreshAccessToken, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, [accessToken, refreshAccessToken]);

  // Derived states
  const isAuthenticated = Boolean(user && accessToken);
  const isAdmin = user?.role === "admin";

  // Memoized context value
  const value = useMemo(
    () => ({
      user,
      setUser,
      updateUser,
      accessToken,
      isAuthenticated,
      isAdmin,
      loading,
      login,
      logout,
      refreshAccessToken,
    }),
    [user, accessToken, isAuthenticated, isAdmin, loading, login, logout, refreshAccessToken, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
