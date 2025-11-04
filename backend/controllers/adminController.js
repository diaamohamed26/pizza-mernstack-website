import User from "../models/User.js";
import Product from "../models/Pizza.js";
import Order from "../models/Order.js";

/**
 * @desc Get Admin Dashboard Summary
 * @route GET /api/admin/dashboard
 * @access Private (Admin)
 */
export const getAdminDashboard = async (req, res) => {
  try {
    // 📊 Run all DB queries in parallel for better performance
    const [totalUsers, totalProducts, totalOrders, orders] = await Promise.all([
      User.countDocuments(),
      Product.countDocuments(),
      Order.countDocuments(),
      Order.find({}, "totalPrice"),
    ]);

    // 💰 Calculate total sales safely
    const totalSales = orders.reduce(
      (sum, order) => sum + (order.totalPrice || 0),
      0
    );

    // ✅ Send summary response
    return res.status(200).json({
      success: true,
      message: "Admin Dashboard Data Fetched Successfully",
      data: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalSales,
      },
    });
  } catch (error) {
    console.error("❌ Error fetching admin dashboard:", error.message);

    return res.status(500).json({
      success: false,
      message: "Server error fetching admin dashboard data",
      error: error.message,
    });
  }
};
