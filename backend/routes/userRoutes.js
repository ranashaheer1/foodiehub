const express = require("express");
const router = express.Router();
const db = require("../config/db");

const {
  verifyToken,
  verifyAdmin,
} = require("../middleware/auth");

// ==========================================
// GET ALL USERS
// ADMIN ONLY
// ==========================================
router.get(
  "/",
  verifyToken,
  verifyAdmin,
  (req, res) => {
    db.query(
      `
      SELECT
        id,
        name,
        email,
        phone,
        role,
        created_at
      FROM users
      ORDER BY created_at DESC
      `,
      (err, results) => {
        if (err) {
          console.error("Fetch users error:", err);

          return res.status(500).json({
            success: false,
            message: "Failed to fetch users",
          });
        }

        res.json({
          success: true,
          users: results,
        });
      }
    );
  }
);

module.exports = router;