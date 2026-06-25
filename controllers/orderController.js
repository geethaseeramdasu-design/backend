const Order = require("../models/Order");
const Cake = require("../models/Cake");

// 🛒 PLACE ORDER (USER)
exports.placeOrder = async (req, res) => {
  try {
    const { cakeId, quantity } = req.body;

    const cake = await Cake.findById(cakeId);

    const totalPrice = cake.price * quantity;

    const order = new Order({
      user: req.user.id,
      cake: cakeId,
      quantity,
      totalPrice
    });

    await order.save();

    res.json({ message: "Order placed successfully", order });

  } catch (err) {
    res.status(500).json(err);
  }
};

// 📦 GET USER ORDERS
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).populate("cake");
    res.json(orders);
  } catch (err) {
    res.status(500).json(err);
  }
};

// 🛠️ UPDATE ORDER STATUS (ADMIN)
exports.updateStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json({ message: "Order updated", order });
  } catch (err) {
    res.status(500).json(err);
  }
};

// 📊 GET ALL ORDERS (ADMIN)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user cake");
    res.json(orders);
  } catch (err) {
    res.status(500).json(err);
  }
};