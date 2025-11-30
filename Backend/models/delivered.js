const mongoose = require("mongoose");

const deliveredSchema = new mongoose.Schema({
  orderId: String,
  userId: String,
  items: Array,
  total: Number,
  createdAt: Date
});

module.exports = mongoose.model("Delivered", deliveredSchema);
