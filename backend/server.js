// backend/server.js
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

const logsDir = path.join(__dirname, "logs");
if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir, { recursive: true });

const accessLogPath = path.join(logsDir, "access.log");

app.use((req, res, next) => {
  const line = `[${new Date().toISOString()}] ${req.method} ${req.url}\n`;
  fs.appendFile(accessLogPath, line, () => {});
  next();
});

app.get("/api/demo", (req, res) => {
  res.json({
    message: "demo ok",
    runtime: "node",
    hint: "use this endpoint for healthcheck",
  });
});

// error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
