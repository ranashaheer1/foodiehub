const upload = require("../middleware/upload");
const path = require("path");
const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");
const verifyToken = require("../middleware/auth");

// REGISTER
router.post("/register", async (req, res) => {
  const { name, email, password, phone } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }

  try {
    db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
      if (err) return res.status(500).json({ success: false, message: "Database error" });

      if (results.length > 0) {
        return res.status(400).json({ success: false, message: "Email already registered" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      db.query(
        "INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)",
        [name, email, hashedPassword, phone || null],
        (err, result) => {
          if (err) return res.status(500).json({ success: false, message: "Failed to register user" });
          res.status(201).json({ success: true, message: "User registered successfully!" });
        }
      );
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// LOGIN
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email and password are required" });
  }

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Database error" });

    if (results.length === 0) {
      return res.status(400).json({ success: false, message: "Invalid email or password" });
    }

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      message: "Login successful!",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  });
});

// CHANGE PASSWORD (protected route — token required)
router.put("/change-password", verifyToken, async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const userId = req.user.id;

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ success: false, message: "Both fields are required" });
  }

  db.query("SELECT * FROM users WHERE id = ?", [userId], async (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Database error" });

    if (results.length === 0) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const user = results[0];
    const isMatch = await bcrypt.compare(currentPassword, user.password);

    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Current password is incorrect" });
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    db.query(
      "UPDATE users SET password = ? WHERE id = ?",
      [hashedNewPassword, userId],
      (err) => {
        if (err) return res.status(500).json({ success: false, message: "Failed to update password" });
        res.json({ success: true, message: "Password changed successfully!" });
      }
    );
  });
});

// UPLOAD PROFILE PICTURE (protected)
router.post("/upload-profile-picture", verifyToken, upload.single("profileImage"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: "No file uploaded" });
  }

  const userId = req.user.id;
  const imagePath = `/uploads/${req.file.filename}`;

  db.query(
    "UPDATE users SET profile_image = ? WHERE id = ?",
    [imagePath, userId],
    (err) => {
      if (err) return res.status(500).json({ success: false, message: "Failed to update profile picture" });

      res.json({ success: true, message: "Profile picture updated!", profileImage: imagePath });
    }
  );
});

module.exports = router;