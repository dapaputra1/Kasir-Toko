const express = require("express");
const router = express.Router();
const db = require("../db");

// 🛒 SIMPAN TRANSAKSI
router.post("/", (req, res) => {
  const { items } = req.body;

  let total = 0;

  items.forEach(item => {
    total += item.qty * item.harga;
  });

  // 1️⃣ simpan ke transaksi
  const sqlTransaksi = "INSERT INTO transaksi (total) VALUES (?)";

  db.query(sqlTransaksi, [total], (err, result) => {
    if (err) return res.status(500).send(err);

    const transaksiId = result.insertId;

    // 2️⃣ simpan detail
    items.forEach(item => {
      const sqlDetail = `
        INSERT INTO detail_transaksi
        (transaksi_id, barang_id, qty, harga, subtotal)
        VALUES (?, ?, ?, ?, ?)
      `;

      db.query(sqlDetail, [
        transaksiId,
        item.id,
        item.qty,
        item.harga,
        item.qty * item.harga
      ]);

      // 3️⃣ kurangi stok
      const sqlUpdateStok = `
        UPDATE barang SET stok = stok - ? WHERE id = ?
      `;

      db.query(sqlUpdateStok, [item.qty, item.id]);
    });

    res.json({
      message: "Transaksi berhasil",
      total: total
    });
  });
});

module.exports = router;