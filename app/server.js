
const express = require("express");

const app = express();
const PORT = process.env.PORT || 8080;
const VERSION = process.env.APP_VERSION || "1.0.0";

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Node.js GitOps Application!",
    application: "Node.js Express API",
    platform: "Google Kubernetes Engine",
    deployment: "Argo CD + Cloud Build",
    version: VERSION
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    service: "nodejs-api"
  });
});

app.get("/version", (req, res) => {
  res.json({
    version: VERSION,
    environment: process.env.NODE_ENV || "development"
  });
});

app.get("/api/users", (req, res) => {
  res.json({
    users: [
      { id: 1, name: "Gowmitha" },
      { id: 2, name: "DevOps Engineer" }
    ]
  });
});

if (require.main === module) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Node.js server running on port ${PORT}`);
  });
}

module.exports = app;
