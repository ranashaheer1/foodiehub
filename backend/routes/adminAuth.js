const verifyToken = require("./auth");

const adminAuth = (req, res, next) => {
  // First verify JWT token
  verifyToken(req, res, () => {
    // Check if logged-in user is admin
    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admin only.",
      });
    }

    next();
  });
};

module.exports = adminAuth;