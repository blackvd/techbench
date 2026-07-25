// The numbers shown on the admin dashboard. Admins only.

const express = require("express");
const Product = require("../models/Product");
const Order = require("../models/Order");
const User = require("../models/User");
const { protect, admin } = require("../middleware/auth");

const router = express.Router();

// GET /api/admin/summary
router.get("/summary", protect, admin, async (req, res) => {
  try {
    const products = await Product.find();
    const orders = await Order.find().sort({ createdAt: -1 });
    const userCount = await User.countDocuments();

    // Money earned = the total of every order.
    const revenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);

    // Parts that are running low, so the admin can restock.
    const lowStock = products
      .filter((p) => p.countInStock <= 4)
      .map((p) => ({
        _id: p._id,
        name: p.name,
        sku: p.sku,
        countInStock: p.countInStock,
      }));

    res.json({
      productCount: products.length,
      orderCount: orders.length,
      userCount,
      revenue,
      pendingOrders: orders.filter((o) => !o.isPaid).length,
      lowStock,
      // the five most recent orders, for a quick glance
      recentOrders: orders.slice(0, 5).map((o) => ({
        _id: o._id,
        customerName: o.customer.fullName,
        totalPrice: o.totalPrice,
        isPaid: o.isPaid,
        createdAt: o.createdAt,
      })),
    });
  } catch (error) {
    res.status(500).json({ message: "Could not load the dashboard." });
  }
});

module.exports = router;
