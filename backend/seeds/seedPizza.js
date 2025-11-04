import mongoose from "mongoose";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import Pizza from "../models/Pizza.js";

dotenv.config();

// __dirname replacement in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const seedPizzas = async () => {
  try {
    // ✅ Read JSON file without import assert
    const data = fs.readFileSync(path.join(__dirname, "../data/pizza.json"), "utf-8");
    const pizzas = JSON.parse(data);

    // ✅ Connect to DB
    await mongoose.connect(process.env.MONGO_URI);

    // ✅ Clear and insert
    await Pizza.deleteMany();
    await Pizza.insertMany(pizzas);

    console.log("🍕 Pizzas Seeded Successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding pizzas:", error.message);
    process.exit(1);
  }
};

seedPizzas();
