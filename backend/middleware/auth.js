// middleware/auth.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Middleware to check if user is logged in
export const protect = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Not authorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(401).json({ message: "User not found" });

    req.user = user;
    next();
  } catch (err) {
    console.error("JWT error:", err);
    return res.status(401).json({ message: "Token invalid" });
  }
};

// Middleware to allow only admins
export const adminOnly = (req, res, next) => {
  // First, check if req.user exists
  if (!req.user) {
    return res.status(401).json({ message: "Not authorized" });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Not an admin" });
  }

  next();
};
