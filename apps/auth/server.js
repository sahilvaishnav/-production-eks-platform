const express = require("express");

const app = express();
const PORT = 3002;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    application: "production-auth",
    message: "Production Auth Service is running",
    version: "1.0.0"
  });
});

app.get("/auth", (req, res) => {
  res.json({
    service: "auth",
    status: "running"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Auth service listening on port ${PORT}`);
});
