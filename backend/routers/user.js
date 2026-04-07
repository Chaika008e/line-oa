const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// ✅ สร้าง user
router.post("/", async (req, res) => {
  const { username, password, name, role } = req.body;

  await pool.query(
    `INSERT INTO users (username, password, name, role)
     VALUES ($1,$2,$3,$4)`,
    [username, password, name, role]
  );

  res.send({ message: "สร้าง user สำเร็จ" });
});

// ✅ ดู user
router.get("/", async (req, res) => {
  const result = await pool.query("SELECT * FROM users");
  res.send(result.rows);
});

module.exports = router;