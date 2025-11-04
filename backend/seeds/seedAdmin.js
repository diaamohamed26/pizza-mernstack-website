// backend/seeder.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import connectDB from "../config/db.js";

dotenv.config();

const seedAdmin = async () => {
  try {
    await connectDB();

    // Check if admin already exists
    const adminExists = await User.findOne({ email: "diaamazize98@gmail.com" });
    if (adminExists) {
      console.log("✅ Admin user already exists:", adminExists.email);
      process.exit();
    }

    // Create admin user with photo path
    const admin = await User.create({
      name: "Admin",
      email: "diaamazize98@gmail.com",
      password: bcrypt.hashSync("123456", 10),
      role: "admin",
      photo: "/uploads/profile/admin.jpg", // ✅ relative path served by Express
    });

    console.log("✅ Admin user created with photo:", admin.photo);
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding admin:", error.message);
    process.exit(1);
  }
};

seedAdmin();
