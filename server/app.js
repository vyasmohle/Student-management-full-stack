const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./Routes/authRoutes"));
app.use("/api/students", require("./Routes/studentRoutes"));

module.exports = app;