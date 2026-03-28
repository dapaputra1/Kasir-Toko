const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root123", // isi kalau kamu pakai password
  database: "toko_sembako"
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database gagal konek:", err.message);
  } else {
    console.log("✅ Database berhasil terkoneksi");
  }
});

module.exports = db;