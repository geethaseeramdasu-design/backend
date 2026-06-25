const express = require("express");
const router = express.Router();

const orderController = require("../controllers/orderController");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// 🛒 USER ROUTES
router.post("/", verifyToken, orderController.placeOrder);
router.get("/my", verifyToken, orderController.getMyOrders);

// 🛠️ ADMIN ROUTES
router.get("/", verifyToken, isAdmin, orderController.getAllOrders);
router.put("/:id", verifyToken, isAdmin, orderController.updateStatus);

module.exports = router;