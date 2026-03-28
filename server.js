const express = require("express");
const cors = require("cors");

const app = express();

// ✅ MIDDLEWARE DULU
app.use(cors());
app.use(express.json());

// ✅ IMPORT ROUTE
const authRoutes = require("./routes/auth");

// 🔥 DEBUG ROUTE
app.use("/auth", (req, res, next) => {
  console.log("AUTH KE HIT");
  next();
}, authRoutes);

app.listen(5000, () => {
  console.log("Server jalan di 5000");
});