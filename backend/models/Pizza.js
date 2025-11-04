import mongoose from "mongoose";

const pizzaSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["Veg", "Non-Veg", "Special"],
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    image: {
      type: String,
      default: "", // make image optional for now to prevent 500 error
    },
    featured: {
      type: Boolean,
      default: false, // add featured field
    },
  },
  { timestamps: true }
);

const Pizza = mongoose.model("Pizza", pizzaSchema);

export default Pizza;
