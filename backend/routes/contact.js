const express = require("express");
const router = express.Router();
const db = require("../config/db");
const verifyToken = require("../middleware/auth");

// SUBMIT CONTACT FORM (logged-in user only)
router.post("/", verifyToken, (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }

  db.query(
    "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
    [name, email, message],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ success: false, message: "Failed to submit message" });
      }

      res.status(201).json({ success: true, message: "Message submitted successfully!" });
    }
  );
});

module.exports = router;