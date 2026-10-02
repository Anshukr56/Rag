const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

console.log("API KEY Loaded:", process.env.GEMINI_API_KEY ? "Yes" : "No");

const express = require("express");
const cors = require("cors");
const ragRoutes = require("./routes/ragRoutes");
const { initializeVectorStore } = require("./services/vectorStore");

const app = express();

// Middlewares
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST"],
  })
);
app.use(express.json());

// Serve frontend static files
app.use(express.static(path.join(__dirname, "../frontend")));

// API Routes
app.use("/api", ragRoutes);

// Root route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Start Server
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await initializeVectorStore();
    app.listen(PORT, () => {
      console.log(` Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
  }
}

startServer();
