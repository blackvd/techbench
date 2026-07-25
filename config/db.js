// This file has ONE job: open the connection to MongoDB.
// We keep it separate so server.js stays short and easy to read.

const mongoose = require("mongoose");

async function connectDB() {
  try {
    // process.env.MONGO_URI comes from the .env file
    const connection = await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected on host:", connection.connection.host);
  } catch (error) {
    console.error("Could not connect to MongoDB:", error.message);
    // If there is no database, the app cannot work, so we stop the program.
    process.exit(1);
  }
}

module.exports = connectDB;
