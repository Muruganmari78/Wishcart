const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Revenue = require("../models/revenue");

router.get("/summary", async (req, res) => {
  try {
    const orders = await Order.find(); // only pending & shipped

    // ALL remaining orders in DB = pending
    const pendingOrders = orders.length;

    // revenue from DB
    const r = await Revenue.findOne();
    const totalRevenue = r ? r.totalRevenue : 0;

    res.json({
      pendingOrders,
      totalRevenue,
      totalOrders: pendingOrders
    });

  } catch (err) {
    console.error("Dashboard error:", err);
    res.status(500).json({ message: "Dashboard failed" });
  }
});

module.exports = router;
