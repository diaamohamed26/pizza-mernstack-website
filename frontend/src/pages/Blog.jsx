import React, { useState } from "react";
import { motion } from "framer-motion";
import Hero from "../assets/images/hero.jpg"; // ✅ replace with your blog hero
import b1 from '../assets/images/blog/1.jpg'
import b2 from '../assets/images/blog/2.jpg'
import b3 from '../assets/images/blog/3.jpg'

// Blog Post Data
const blogs = [
  {
    id: 1,
    title: "Top 5 Pizza Toppings Loved Worldwide",
    description: "From pepperoni to exotic veggies – see the all-time favorites.",
    date: "Sep 20, 2025",
    category: "Tips",
    image: 
      b1,
  },
  {
    id: 2,
    title: "Behind the Scenes: Our Pizza Kitchen",
    description: "A sneak peek into how our chefs craft pizzas with passion.",
    date: "Sep 10, 2025",
    category: "Stories",
    image:
      b2,
  },
  {
    id: 3,
    title: "Why Wood-Fired Pizza Tastes Better",
    description: "The smoky, crispy crust secret revealed!",
    date: "Aug 30, 2025",
    category: "Tips",
    image:
      b3,
  },
];

// 🔹 Categories
const categories = ["All", "Tips", "Stories"];

function Blog() {
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("default");

  // 🔹 Filtered
  const filteredBlogs =
    filter === "All" ? blogs : blogs.filter((b) => b.category === filter);

  // 🔹 Sorted
  const sortedBlogs = [...filteredBlogs].sort((a, b) => {
    if (sort === "title") return a.title.localeCompare(b.title);
    if (sort === "latest")
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    return 0;
  });

  return (
    <div className="bg-white text-gray-800">
      {/* 🔹 Hero Section */}
      <section
        className="h-[60vh] bg-cover bg-center flex items-center justify-center relative"
        style={{
          backgroundImage: `url(${Hero})`,
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-white text-5xl font-bold text-center"
        >
          Our Blog
        </motion.h1>
      </section>

      {/* 🔹 Filters & Sorting */}
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-wrap gap-4 justify-between items-center">
        <div className="flex gap-3 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg shadow-md transition ${
                filter === cat
                  ? "bg-red-600 text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          onChange={(e) => setSort(e.target.value)}
          className="px-3 py-2 border rounded-lg"
        >
          <option value="default">Sort by</option>
          <option value="latest">Latest</option>
          <option value="title">Title (A–Z)</option>
        </select>
      </div>

      {/* 🔹 Blog Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {sortedBlogs.map((blog, index) => (
          <motion.div
            key={blog.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            {/* image */}
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-60 object-cover"
            />

            {/* content */}
            <div className="p-5">
              <p className="text-sm text-gray-500">{blog.date}</p>
              <h3 className="text-xl font-semibold text-gray-800 mt-1">
                {blog.title}
              </h3>
              <p className="text-gray-600 text-sm mt-2">{blog.description}</p>

              <button className="mt-4 text-red-600 font-medium hover:underline">
                Read More →
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Blog;
