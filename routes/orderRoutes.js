// All the URLs that start with /api/orders are handled here.

const express = require("express");
const Order = require("../models/Order");
const Product = require("../models/Product");
const { protect, admin } = require("../middleware/auth");

const router = express.Router();

// POST /api/orders  -> the customer validates the cart
// "protect" means only a logged-in user can reach this route.
router.post("/", protect, async (req, res) => {
  try {
    const { customer, items, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "Your cart is empty." });
    }

    // IMPORTANT RULE: never trust the price sent by the browser.
    // Someone could change it before sending. So we read the real price
    // from the database and calculate the total ourselves.
    const checkedItems = [];
    let totalPrice = 0;

    for (const item of items) {
      const product = await Product.findById(item.product);

      if (!product) {
        return res
          .status(404)
          .json({ message: "One product in your cart no longer exists." });
      }

      if (product.countInStock < item.quantity) {
        return res
          .status(400)
          .json({ message: `Not enough stock for ${product.name}.` });
      }

      checkedItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      });

      totalPrice += product.price * item.quantity;
    }

    const order = await Order.create({
      user: req.user._id, // comes from the token, not from the browser form
      customer,
      items: checkedItems,
      totalPrice,
      paymentMethod: paymentMethod || "Cash on delivery",
    });

    // The parts are sold, so we remove them from the stock.
    for (const item of checkedItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { countInStock: -item.quantity },
      });
    }

    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ===== Admin routes =====
// These must come BEFORE "/:id" so "all" and "mine" are not read as ids.

// GET /api/orders/all -> every order from every customer. Admins only.
router.get("/all", protect, admin, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Could not load the orders." });
  }
});

// PATCH /api/orders/:id/pay -> mark an order as paid. Admins only.
router.patch("/:id/pay", protect, admin, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "This order does not exist." });
    }

    order.isPaid = true;
    await order.save();

    res.json(order);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET /api/orders/mine -> the order history of the logged-in user.
// IMPORTANT: this line must be ABOVE "/:id". Otherwise Express would think
// "mine" is an id and try to look it up as one.
router.get("/mine", protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1, // newest first
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Could not load your orders." });
  }
});

// GET /api/orders/:id -> show one order (the confirmation page uses this)
router.get("/:id", protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "This order does not exist." });
    }

    // A user may only see their OWN orders.
    if (order.user.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "You cannot view this order." });
    }

    res.json(order);
  } catch (error) {
    res.status(404).json({ message: "This order does not exist." });
  }
});

module.exports = router;
