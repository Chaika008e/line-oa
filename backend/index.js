const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// 🔹 import route
const reportRoute = require("./routes/report");
const userRoute = require("./routes/user");
const dashboardRoute = require("./routes/dashboard");
const authRoute = require("./routes/auth");
const assignRoute = require("./routes/assign");

// 🔹 ใช้ route
app.use("/report", reportRoute);
app.use("/user", userRoute);
app.use("/dashboard", dashboardRoute);
app.use("/auth", authRoute);
app.use("/assign", assignRoute);    

// 🚀 start server
app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});