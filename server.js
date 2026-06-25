const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("🎂 BakingGo Backend Running");
});

const analyticsRoutes = require("./routes/analyticsRoutes");

app.use("/api/analytics", analyticsRoutes);
const orderRoutes = require("./routes/orderRoutes");

app.use("/api/orders", orderRoutes);
const cakeRoutes = require("./routes/cakeRoutes");

app.use("/api/cakes", cakeRoutes);
const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);

// connect DB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log("DB Error:", err));

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});