const express = require("express");
const router = express.Router();
const pool = require("../config/db");

router.post("/", async (req, res) => {
  const { report_id, assigned_to, role } = req.body;

  await pool.query(
    `INSERT INTO assignments (report_id, assigned_to, role)
     VALUES ($1,$2,$3)`,
    [report_id, assigned_to, role]
  );

  res.send({ message: "มอบหมายสำเร็จ" });
});

module.exports = router;