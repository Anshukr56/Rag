const express = require("express");
const router = express.Router();
const upload = require("../middlewares/uploadMiddleware");
const { uploadPDF, askQuestion } = require("../controllers/ragController");

// File upload route
router.post("/upload", upload.single("file"), uploadPDF);

// RAG Question-answering route
router.post("/question", askQuestion);

module.exports = router;
