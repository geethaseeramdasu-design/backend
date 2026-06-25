const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  cake: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Cake"
  },
  quantity: Number,
  totalPrice: Number,
  status: {
    type: String,
    enum: ["Pending", "Preparing", "Delivered"],
    default: "Pending"
  }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);