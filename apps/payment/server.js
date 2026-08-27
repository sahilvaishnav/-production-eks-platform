const express = require("express");

const app = express();
const PORT = 3003;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    application: "production-payment",
    message: "Production Payment Service is running",
    version: "1.0.0"
  });
});

app.get("/payment", (req, res) => {
  res.json({
    service: "payment",
    status: "running"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Payment service listening on port ${PORT}`);
});
