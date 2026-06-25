const Cake = require("../models/Cake");

// ➤ ADD CAKE (ADMIN ONLY)
exports.addCake = async (req, res) => {
  try {
    const cake = new Cake(req.body);
    await cake.save();
    res.json({ message: "Cake added successfully", cake });
  } catch (err) {
    res.status(500).json(err);
  }
};

// ➤ GET ALL CAKES
exports.getCakes = async (req, res) => {
  try {
    const cakes = await Cake.find();
    res.json(cakes);
  } catch (err) {
    res.status(500).json(err);
  }
};

// ➤ GET SINGLE CAKE
exports.getCakeById = async (req, res) => {
  try {
    const cake = await Cake.findById(req.params.id);
    res.json(cake);
  } catch (err) {
    res.status(500).json(err);
  }
};

// ➤ UPDATE CAKE (ADMIN ONLY)
exports.updateCake = async (req, res) => {
  try {
    const cake = await Cake.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ message: "Cake updated", cake });
  } catch (err) {
    res.status(500).json(err);
  }
};

// ➤ DELETE CAKE (ADMIN ONLY)
exports.deleteCake = async (req, res) => {
  try {
    await Cake.findByIdAndDelete(req.params.id);
    res.json({ message: "Cake deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
};