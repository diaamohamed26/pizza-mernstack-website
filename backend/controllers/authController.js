import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import path from "path";
import fs from "fs";

// ============================================
// 🔐 Helper: Generate JWT Token
// ============================================
const generateToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

// ============================================
// 🧾 REGISTER USER
// ============================================
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "User already exists" });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Handle optional profile image
    let profileImage = null;
    if (req.file) {
      profileImage = `/uploads/profile/${req.file.filename}`;
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      profileImage,
    });

    const token = generateToken(user);

    res.status(201).json({
      accessToken: token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profileImage: user.profileImage,
      },
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ============================================
// 🔑 LOGIN USER
// ============================================
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken(user);

    res.json({
      accessToken: token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profileImage: user.profileImage,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ============================================
// 🧑‍💼 UPDATE PROFILE
// ============================================
export const updateProfile = async (req, res) => {
  try {
    // Handle multer file errors
    if (req.fileValidationError) {
      return res.status(400).json({ message: req.fileValidationError });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Update fields
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    if (req.file) {
      try {
        if (user.profileImage) {
          const oldPath = path.join(process.cwd(), user.profileImage.replace(/^\//, ""));
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        }
      } catch (err) {
        console.error("Failed to delete old profile image:", err.message);
      }
      user.profileImage = `/uploads/profile/${req.file.filename}`;
    }

    if (req.body.password?.trim()) {
      user.password = await bcrypt.hash(req.body.password, 10);
    }

    const updatedUser = await user.save();
    const token = generateToken(updatedUser);

    res.json({
      accessToken: token,
      user: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        profileImage: updatedUser.profileImage,
      },
    });
  } catch (err) {
    console.error("Profile update error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

