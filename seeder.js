// Small script that fills the database with the starting catalogue
// and one demo customer account. Run it ONCE:   npm run seed
// To empty the database:                        npm run seed:delete

require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const Order = require("./models/Order");
const User = require("./models/User");
const products = require("./data/products");

async function importData() {
  try {
    // We delete first so that running the script twice does not create duplicates.
    await Product.deleteMany();
    await Order.deleteMany();
    await User.deleteMany();

    await Product.insertMany(products);

    // A demo account you can log in with straight away.
    // We use .create (not insertMany) so the password gets hashed.
    await User.create({
      name: "Demo Customer",
      email: "demo@techbench.ci",
      password: "demo123",
    });

    // An admin account, to reach the admin pages.
    await User.create({
      name: "Shop Admin",
      email: "admin@techbench.ci",
      password: "admin123",
      isAdmin: true,
    });

    console.log(`${products.length} products added to the database.`);
    console.log("Demo account:  demo@techbench.ci / demo123");
    console.log("Admin account: admin@techbench.ci / admin123");
    process.exit(0);
  } catch (error) {
    console.error("Import failed:", error.message);
    process.exit(1);
  }
}

async function destroyData() {
  try {
    await Product.deleteMany();
    await Order.deleteMany();
    await User.deleteMany();
    console.log("Database emptied.");
    process.exit(0);
  } catch (error) {
    console.error("Delete failed:", error.message);
    process.exit(1);
  }
}

async function run() {
  await connectDB();

  if (process.argv.includes("--delete")) {
    await destroyData();
  } else {
    await importData();
  }

  await mongoose.connection.close();
}

run();
