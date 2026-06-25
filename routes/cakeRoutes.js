const express = require("express");
const router = express.Router();
const cakeController = require("../controllers/cakeController");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// 🌍 PUBLIC ROUTES
router.get("/", cakeController.getCakes);
router.get("/:id", cakeController.getCakeById);

// 🔐 ADMIN ONLY ROUTES
router.post("/", verifyToken, isAdmin, cakeController.addCake);
router.put("/:id", verifyToken, isAdmin, cakeController.updateCake);
router.delete("/:id", verifyToken, isAdmin, cakeController.deleteCake);

module.exports = router;