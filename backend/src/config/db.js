const mongoose = require("mongoose");

// register once, before connecting
mongoose.connection.on("error", (err) => console.error("MongoDB error:", err));
mongoose.connection.on("disconnected", () => console.warn("MongoDB disconnected"));
mongoose.connection.on("reconnected", () => console.log("MongoDB reconnected"));

async function connectDB() {
  try {
    console.log("connecting to db...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("db connected successfully.");
  } catch (err) {
    console.error("db connection failed:", err);
    process.exit(1);
  }
}

module.exports = connectDB;