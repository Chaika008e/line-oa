const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// ✅ POST /report
router.post("/", async (req, res) => {
  try {
    const { name, phone, address, category, detail, lat, lng } = req.body;

    await pool.query(
      `INSERT INTO reports (name, phone, address, category, detail, lat, lng)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [name, phone, address, category, detail, lat, lng]
    );

    res.send({ message: "บันทึกสำเร็จ" });
  } catch (err) {
    console.error(err);
    res.status(500).send("error");
  }
});

module.exports = router;