const express = require("express");
const { Pool } = require("pg");

const app = express();

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "Line-oa",
  password: "123456",
  port: 5432,
});

pool.connect()
  .then(() => {
    console.log("✅ Connected to PostgreSQL");
  })
  .catch(err => {
    console.error("❌ DB connection error:", err);
  });

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});

module.exports = pool;