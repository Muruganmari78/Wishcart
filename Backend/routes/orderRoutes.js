const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Revenue = require("../models/revenue");
const { app } = require("../server");

// ========================================
// GET ALL ORDERS
// ========================================
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ========================================
// USER ORDER HISTORY
// ========================================
router.get("/history/:userId", async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId }).sort({
      createdAt: -1,
    });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ========================================
// CREATE ORDER
// ========================================
router.post("/", async (req, res) => {
  try {
    const order = new Order(req.body);
    const saved = await order.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ========================================
// UPDATE ORDER STATUS
// ========================================
router.put("/status/:id", async (req, res) => {
  try {
    const status = req.body.status;
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ message: "Order not found" });

    // CANCEL ORDER
    if (status === "Cancelled") {
      await order.deleteOne();
      return res.json({ message: "Order cancelled and deleted" });
    }

    // DELIVERED ORDER
    if (status === "Delivered") {
      const amount = order.total;

      // UPDATE REVENUE
      let revenue = await Revenue.findOne();
      if (revenue) {
        revenue.totalRevenue += amount;
        await revenue.save();
      } else {
        await Revenue.create({ totalRevenue: amount });
      }

      order.status = "Delivered";
      await order.save();

      return res.json({
        message: "Order delivered successfully",
        revenueAdded: amount,
      });
    }

    // ANY OTHER STATUS
    order.status = status;
    await order.save();
    res.json(order);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ========================================
// DELIVERED ORDERS
// ========================================
router.get("/delivered", async (req, res) => {
  try {
    const delivered = await Order.find({ status: "Delivered" }).sort({
      createdAt: -1,
    });
    res.json(delivered);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ========================================
// TODAY'S SALE
// ========================================
router.get("/todaysale", async (req, res) => {
  try {
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    const sales = await Order.find({
      status: "Delivered",
      updatedAt: { $gte: today },
    });

    const totalSale = sales.reduce((sum, ord) => sum + ord.total, 0);

    res.json({ totalSale, count: sales.length, sales });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;// ROUTES
app.use("/api/orders", require("./routes/orderRoutes"));

