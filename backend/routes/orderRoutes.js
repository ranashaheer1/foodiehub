const express = require("express");
const router = express.Router();
const db = require("../config/db");

const {
  verifyToken,
  verifyAdmin,
} = require("../middleware/auth");

// ==========================================
// PLACE ORDER
// LOGGED-IN USER
// ==========================================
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

  if (
    !fullName ||
    !phone ||
    !address ||
    !city ||
    !items ||
    items.length === 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Missing order details",
    });
  }

  db.query(
    `
    INSERT INTO orders
    (
      user_id,
      full_name,
      phone,
      address,
      city,
      instructions,
      payment_method,
      subtotal,
      delivery_fee,
      total
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      userId,
      fullName,
      phone,
      address,
      city,
      instructions || "",
      paymentMethod,
      subtotal,
      deliveryFee,
      total,
    ],
    (err, result) => {
      if (err) {
        console.error("Order insert error:", err);

        return res.status(500).json({
          success: false,
          message: "Failed to place order",
        });
      }

      const orderId = result.insertId;

      const itemValues = items.map((item) => [
        orderId,
        item.id,
        item.name,
        item.price,
        item.quantity,
      ]);

      db.query(
        `
        INSERT INTO order_items
        (
          order_id,
          food_id,
          food_name,
          price,
          quantity
        )
        VALUES ?
        `,
        [itemValues],
        (err2) => {
          if (err2) {
            console.error("Order items insert error:", err2);

            return res.status(500).json({
              success: false,
              message: "Failed to save order items",
            });
          }

          res.status(201).json({
            success: true,
            message: "Order placed successfully!",
            orderId,
          });
        }
      );
    }
  );
});

// ==========================================
// GET MY ORDERS
// LOGGED-IN USER
// ==========================================
router.get("/my-orders", verifyToken, (req, res) => {
  const userId = req.user.id;

  db.query(
    `
    SELECT *
    FROM orders
    WHERE user_id = ?
    ORDER BY created_at DESC
    `,
    [userId],
    (err, orders) => {
      if (err) {
        console.error("Fetch my orders error:", err);

        return res.status(500).json({
          success: false,
          message: "Database error",
        });
      }

      if (orders.length === 0) {
        return res.json({
          success: true,
          orders: [],
        });
      }

      const orderIds = orders.map((order) => order.id);

      db.query(
        `
        SELECT *
        FROM order_items
        WHERE order_id IN (?)
        `,
        [orderIds],
        (err2, items) => {
          if (err2) {
            console.error("Fetch order items error:", err2);

            return res.status(500).json({
              success: false,
              message: "Database error",
            });
          }

          const ordersWithItems = orders.map((order) => ({
            ...order,
            items: items.filter(
              (item) => Number(item.order_id) === Number(order.id)
            ),
          }));

          res.json({
            success: true,
            orders: ordersWithItems,
          });
        }
      );
    }
  );
});

// ==========================================
// GET ALL ORDERS
// ADMIN ONLY
// ==========================================
router.get("/all", verifyToken, verifyAdmin, (req, res) => {
  db.query(
    `
    SELECT
      orders.*,
      users.name AS customer_name,
      users.email AS customer_email
    FROM orders
    JOIN users
      ON orders.user_id = users.id
    ORDER BY orders.created_at DESC
    `,
    (err, orders) => {
      if (err) {
        console.error("Fetch all orders error:", err);

        return res.status(500).json({
          success: false,
          message: "Database error",
        });
      }

      if (orders.length === 0) {
        return res.json({
          success: true,
          orders: [],
        });
      }

      const orderIds = orders.map((order) => order.id);

      db.query(
        `
        SELECT *
        FROM order_items
        WHERE order_id IN (?)
        `,
        [orderIds],
        (err2, items) => {
          if (err2) {
            console.error("Fetch all order items error:", err2);

            return res.status(500).json({
              success: false,
              message: "Database error",
            });
          }

          const ordersWithItems = orders.map((order) => ({
            ...order,
            items: items.filter(
              (item) => Number(item.order_id) === Number(order.id)
            ),
          }));

          res.json({
            success: true,
            orders: ordersWithItems,
          });
        }
      );
    }
  );
});

// ==========================================
// UPDATE ORDER STATUS
// ADMIN ONLY
// ==========================================
router.put("/:id/status", verifyToken, verifyAdmin, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const allowedStatuses = [
    "Pending",
    "Preparing",
    "Ready",
    "Delivered",
    "Cancelled",
  ];

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid order status",
    });
  }

  db.query(
    `
    UPDATE orders
    SET status = ?
    WHERE id = ?
    `,
    [status, id],
    (err) => {
      if (err) {
        console.error("Update order status error:", err);

        return res.status(500).json({
          success: false,
          message: "Failed to update status",
        });
      }

      res.json({
        success: true,
        message: "Order status updated successfully!",
      });
    }
  );
});

module.exports = router;