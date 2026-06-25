const express = require("express");
const router = express.Router();

const analyticsController = require("../controllers/analyticsController");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// 📊 ADMIN ONLY DASHBOARD
router.get("/", verifyToken, isAdmin, analyticsController.getStats);

module.exports = router;