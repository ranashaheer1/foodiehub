const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const db = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const foodRoutes = require("./routes/foodRoutes");
const orderRoutes = require("./routes/orderRoutes");
const contactRoutes = require("./routes/contact");
const userRoutes = require("./routes/userRoutes");

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());

app.use(express.json());

app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// ==========================================
// HOME
// ==========================================
app.get("/", (req, res) => {
  res.json({
    message: "FoodieHub backend is running! 🍔",
  });
});

// ==========================================
// API ROUTES
// ==========================================
app.use("/api/auth", authRoutes);

app.use("/api/foods", foodRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/contact", contactRoutes);

app.use("/api/users", userRoutes);

// ==========================================
// START SERVER
// ==========================================
app.listen(PORT, () => {
  console.log(
    `✅ Server running on http://localhost:${PORT}`
  );
});