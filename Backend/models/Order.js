const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userId: String,
    items: [
      {
        productId: String,
        name: String,
        price: Number,
        image: String,
        quantity: Number,
      },
    ],
    shipping: {
      name: String,
      address: String,
      phone: String,
    },
    total: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
