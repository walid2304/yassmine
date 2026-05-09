const express = require("express");
const cors = require("cors");

const authRoutes = require("./modules/auth/auth.routes");
const catalogRoutes = require("./modules/catalog/catalog.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/catalog", catalogRoutes);
app.use("/api/auth", authRoutes);

module.exports = app;
