const db = require("../db");

exports.login = (req, res) => {
  console.log("MASUK LOGIN"); // 🔥 DEBUG

  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username=? AND password=?",
    [username, password],
    (err, result) => {
      if (err) return res.status(500).send(err);

      if (result.length === 0) {
        return res.status(401).json({ message: "Login gagal" });
      }

      res.json(result[0]);
    }
  );
};