const express = require("express");
const router = express.Router();
const db = require("../config/db");
const verifyToken = require("../middleware/auth");

// PLACE ORDER (logged-in user)
router.post("/", verifyToken, (req, res) => {
  const userId = req.user.id;
  const {
    fullName,
    phone,
    address,
    city,
    instructions,
    paymentMethod,
    subtotal,
    deliveryFee,
    total,
    items,
  } = req.body;

  if (!fullName || !phone || !address || !city || !items || items.length === 0) {
    return res.status(400).json({ success: false, message: "Missing order details" });
  }

  db.query(
    `INSERT INTO orders (user_id, full_name, phone, address, city, instructions, payment_method, subtotal, delivery_fee, total)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [userId, fullName, phone, address, city, instructions || "", paymentMethod, subtotal, deliveryFee, total],
    (err, result) => {
      if (err) return res.status(500).json({ success: false, message: "Failed to place order" });

      const orderId = result.insertId;

      const itemValues = items.map((item) => [
        orderId,
        item.id,
        item.name,
        item.price,
        item.quantity,
      ]);

      db.query(
        "INSERT INTO order_items (order_id, food_id, food_name, price, quantity) VALUES ?",
        [itemValues],
        (err2) => {
          if (err2) return res.status(500).json({ success: false, message: "Failed to save order items" });

          res.status(201).json({ success: true, message: "Order placed successfully!", orderId });
        }
      );
    }
  );
});

// GET my orders (logged-in user)
router.get("/my-orders", verifyToken, (req, res) => {
  const userId = req.user.id;

  db.query(
    "SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC",
    [userId],
    (err, orders) => {
      if (err) return res.status(500).json({ success: false, message: "Database error" });

      if (orders.length === 0) {
        return res.json({ success: true, orders: [] });
      }

      const orderIds = orders.map((o) => o.id);

      db.query(
        "SELECT * FROM order_items WHERE order_id IN (?)",
        [orderIds],
        (err2, items) => {
          if (err2) return res.status(500).json({ success: false, message: "Database error" });

          const ordersWithItems = orders.map((order) => ({
            ...order,
            items: items.filter((i) => i.order_id === order.id),
          }));

          res.json({ success: true, orders: ordersWithItems });
        }
      );
    }
  );
});

// GET all orders (Admin)
router.get("/all", verifyToken, (req, res) => {
  db.query(
    "SELECT orders.*, users.name AS customer_name FROM orders JOIN users ON orders.user_id = users.id ORDER BY orders.created_at DESC",
    (err, results) => {
      if (err) return res.status(500).json({ success: false, message: "Database error" });
      res.json({ success: true, orders: results });
    }
  );
});

// UPDATE order status (Admin)
router.put("/:id/status", verifyToken, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  db.query("UPDATE orders SET status = ? WHERE id = ?", [status, id], (err) => {
    if (err) return res.status(500).json({ success: false, message: "Failed to update status" });
    res.json({ success: true, message: "Order status updated!" });
  });
});

module.exports = router;