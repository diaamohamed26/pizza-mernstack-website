import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization; // Expect "Bearer <token>"
    if (!authHeader) return res.status(401).json({ message: "No token provided" });

    const token = authHeader.split(" ")[1]; // Extract the token
    if (!token) return res.status(401).json({ message: "Token malformed" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Attach payload to request
    next();
  } catch (err) {
    console.error("❌ JWT Auth Error:", err.message);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};
