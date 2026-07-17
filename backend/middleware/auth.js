const jwt = require("jsonwebtoken");

// ===============================
// VERIFY TOKEN
// ===============================
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "No token provided",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

// ===============================
// VERIFY ADMIN
// ===============================
const verifyAdmin = (req, res, next) => {
  if (
    !req.user ||
    String(req.user.role).toLowerCase() !== "admin"
  ) {
    return res.status(403).json({
      success: false,
      message: "Access denied. Admin only.",
    });
  }

  next();
};
// ===============================
// EXPORT BOTH FUNCTIONS
// ===============================
module.exports = {
  verifyToken,
  verifyAdmin,
};