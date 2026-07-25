// All the URLs that start with /api/products are handled here.

const express = require("express");
const Product = require("../models/Product");
const { protect, admin } = require("../middleware/auth");

const router = express.Router();

// GET /api/products
// Returns the full list. You can also filter and search:
//   /api/products?category=Monitors
//   /api/products?keyword=ssd
router.get("/", async (req, res) => {
  try {
    const filter = {};

    if (req.query.category && req.query.category !== "All") {
      filter.category = req.query.category;
    }

    if (req.query.keyword) {
      // "i" means the search is not case sensitive: "SSD" also finds "ssd".
      filter.name = { $regex: req.query.keyword, $options: "i" };
    }

    const products = await Product.find(filter).sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Could not load the products." });
  }
});

// GET /api/products/:id  -> one single product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "This product does not exist." });
    }

    res.json(product);
  } catch (error) {
    // We land here when the id is not a valid MongoDB id.
    res.status(404).json({ message: "This product does not exist." });
  }
});

// POST /api/products  -> add a new product. Admins only.
router.post("/", protect, admin, async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT /api/products/:id  -> edit an existing product. Admins only.
router.put("/:id", protect, admin, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // return the updated version, not the old one
      runValidators: true, // still check the rules from the model
    });

    if (!product) {
      return res.status(404).json({ message: "This product does not exist." });
    }

    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE /api/products/:id  -> remove a product. Admins only.
router.delete("/:id", protect, admin, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "This product does not exist." });
    }

    res.json({ message: "Product removed." });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
