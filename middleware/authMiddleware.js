const jwt = require("jsonwebtoken");

// 🔐 VERIFY USER TOKEN
exports.verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // store user data
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// 🛠️ ADMIN ONLY ACCESS
exports.isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access only" });
  }
  next();
};