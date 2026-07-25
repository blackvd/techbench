// ===== Starting point of the backend =====
// Run it with:  npm run dev   (or npm start)

require("dotenv").config(); // reads the .env file
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");

connectDB();

const app = express();

// cors lets the React app (port 5173) talk to this API (port 5000).
app.use(cors());
// This line reads the JSON sent by the browser and puts it in req.body.
app.use(express.json());

// A small test route, useful to check that the server is alive.
app.get("/", (req, res) => {
  res.send("TechBench API is running.");
});

app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);

// If no route matched, we arrive here.
app.use((req, res) => {
  res.status(404).json({ message: "This address does not exist on the API." });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
