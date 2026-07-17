const express = require("express");
const router = express.Router();
const db = require("../config/db");

const {
  verifyToken,
  verifyAdmin,
} = require("../middleware/auth");

// ==========================================
// SUBMIT CONTACT FORM
// LOGGED-IN USER ONLY
// ==========================================
router.post(
  "/",
  verifyToken,
  (req, res) => {
    const {
      name,
      email,
      message,
    } = req.body;

    if (
      !name ||
      !email ||
      !message
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    db.query(
      `
      INSERT INTO contacts
      (name, email, message)
      VALUES (?, ?, ?)
      `,
      [
        name,
        email,
        message,
      ],
      (err) => {
        if (err) {
          console.error(
            "Contact form error:",
            err
          );

          return res.status(500).json({
            success: false,
            message:
              "Failed to submit message",
          });
        }

        res.status(201).json({
          success: true,
          message:
            "Message submitted successfully!",
        });
      }
    );
  }
);

// ==========================================
// GET ALL CONTACT MESSAGES
// ADMIN ONLY
// ==========================================
router.get(
  "/all",
  verifyToken,
  verifyAdmin,
  (req, res) => {
    db.query(
      `
      SELECT *
      FROM contacts
      ORDER BY created_at DESC
      `,
      (err, results) => {
        if (err) {
          console.error(
            "Fetch messages error:",
            err
          );

          return res.status(500).json({
            success: false,
            message:
              "Failed to fetch messages",
          });
        }

        res.json({
          success: true,
          messages: results,
        });
      }
    );
  }
);

module.exports = router;