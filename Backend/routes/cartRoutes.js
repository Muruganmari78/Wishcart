const express = require("express");
const router = express.Router();
const Cart = require("../models/cart");

// GET CART by User ID
router.get("/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });

    if (!cart) {
      return res.json({ userId: req.params.userId, items: [] });
    }

    res.json(cart);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD ITEM TO CART
router.post("/:userId", async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.params.userId });

    if (!cart) {
      cart = new Cart({
        userId: req.params.userId,
        items: [],
      });
    }

    const incomingItem = req.body;

    const existingItem = cart.items.find(
      (item) => item.productId === incomingItem.productId
    );

    if (existingItem) {
      existingItem.quantity += incomingItem.quantity;
    } else {
      cart.items.push(incomingItem);
    }

    const saved = await cart.save();
    res.json(saved);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE A SINGLE PRODUCT FROM CART
router.delete("/:userId/:productId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) => item.productId !== req.params.productId
    );

    await cart.save();
    res.json({ message: "Item removed", cart });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CLEAR CART
router.delete("/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = [];
    await cart.save();

    res.json({ message: "Cart cleared", cart });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
