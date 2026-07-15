const express = require("express");
const router = express.Router();
const db = require("../config/db");
const verifyToken = require("../middleware/auth");

// GET all active foods (public — Menu page ke liye)
router.get("/", (req, res) => {
  db.query("SELECT * FROM foods WHERE status = 'Active'", (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Database error" });
    res.json({ success: true, foods: results });
  });
});

// GET all foods including inactive (Admin ke liye)
router.get("/all", verifyToken, (req, res) => {
  db.query("SELECT * FROM foods", (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Database error" });
    res.json({ success: true, foods: results });
  });
});

// ADD new food (Admin only)
router.post("/", verifyToken, (req, res) => {
  const { name, category, price, image, status } = req.body;

  if (!name || !category || !price) {
    return res.status(400).json({ success: false, message: "Name, category, and price are required" });
  }

  db.query(
    "INSERT INTO foods (name, category, price, image, status) VALUES (?, ?, ?, ?, ?)",
    [name, category, price, image || null, status || "Active"],
    (err, result) => {
      if (err) return res.status(500).json({ success: false, message: "Failed to add food" });
      res.status(201).json({ success: true, message: "Food added successfully!", id: result.insertId });
    }
  );
});

// UPDATE food (Admin only)
router.put("/:id", verifyToken, (req, res) => {
  const { id } = req.params;
  const { name, category, price, image, status } = req.body;

  db.query(
    "UPDATE foods SET name = ?, category = ?, price = ?, image = ?, status = ? WHERE id = ?",
    [name, category, price, image, status, id],
    (err) => {
      if (err) return res.status(500).json({ success: false, message: "Failed to update food" });
      res.json({ success: true, message: "Food updated successfully!" });
    }
  );
});

// DELETE food (Admin only)
router.delete("/:id", verifyToken, (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM foods WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to delete food" });
    res.json({ success: true, message: "Food deleted successfully!" });
  });
});

module.exports = router;