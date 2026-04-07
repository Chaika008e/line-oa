const express = require("express");
const router = express.Router();
const pool = require("../config/db");

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const result = await pool.query(
    "SELECT * FROM users WHERE username=$1 AND password=$2",
    [username, password]
  );

  if (result.rows.length === 0) {
    return res.status(401).send("login fail");
  }

  res.send(result.rows[0]);
});

module.exports = router;