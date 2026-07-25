// A "model" is the shape of one document inside a MongoDB collection.
// Here we describe what one computer part looks like in our database.

const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    sku: {
      type: String, // short reference code printed on the box, e.g. "GPU-4070TS"
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      // Only these five values are accepted. Anything else is rejected.
      enum: ["Desktops", "Monitors", "Storage", "Cases", "Components"],
    },
    brand: {
      type: String,
      required: true,
    },
    price: {
      type: Number, // price in FCFA (no decimals needed)
      required: true,
      min: 0,
    },
    image: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    // Two or three technical facts shown on the card, like on a real spec sheet.
    specs: [
      {
        label: { type: String, required: true }, // e.g. "VRAM"
        value: { type: String, required: true }, // e.g. "16 GB GDDR6X"
      },
    ],
    countInStock: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
  },
  {
    // Mongoose adds createdAt and updatedAt automatically.
    timestamps: true,
  }
);

module.exports = mongoose.model("Product", productSchema);
