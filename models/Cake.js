const mongoose = require("mongoose");

const cakeSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  category: String,
  image: String,
  likes: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model("Cake", cakeSchema);