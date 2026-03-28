const express = require("express");
const router = express.Router();
const db = require("../db");

// 🔥 SCAN + DATABASE
router.post("/scan", (req, res) => {
  const { barcode } = req.body;

  const sql = "SELECT * FROM barang WHERE barcode=?";

  db.query(sql, [barcode], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Database error");
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "Barang tidak ditemukan"
      });
    }

    res.json(result[0]);
  });
});

// TEST
router.get("/", (req, res) => {
  res.send("Barang route aktif + DB");
});

module.exports = router;