const User = require("../models/User");
const Cake = require("../models/Cake");
const Order = require("../models/Order");

// 📊 TOTAL COUNTS (ADMIN DASHBOARD)
exports.getStats = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const cakes = await Cake.countDocuments();
    const orders = await Order.countDocuments();

    const revenueData = await Order.find();
    let revenue = 0;

    revenueData.forEach(o => {
      revenue += o.totalPrice;
    });

    res.json({
      totalUsers: users,
      totalCakes: cakes,
      totalOrders: orders,
      totalRevenue: revenue
    });

  } catch (err) {
    res.status(500).json(err);
  }
};