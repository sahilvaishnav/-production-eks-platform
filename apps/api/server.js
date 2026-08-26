const express = require("express");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    application: "production-api",
    message: "Production API is running",
    version: "1.0.0"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy"
  });
});

app.get("/api", (req, res) => {
  res.json({
    service: "api",
    status: "running"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`API service listening on port ${PORT}`);
});
