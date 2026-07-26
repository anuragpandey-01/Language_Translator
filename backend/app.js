const express = require("express");
const cors = require("cors");

const translateRoutes = require("./src/routes/translateRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "Translator API is running"
  });
});

// Translation route
app.use("/api/translate", translateRoutes);

module.exports = app;