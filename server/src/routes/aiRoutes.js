const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/authMiddleware");
const { creditCheck } = require("../middlewares/creditCheck");
const { generateMessage } = require("../controllers/aiController");

// POST /api/v1/ai/generate
router.post("/generate", protect, creditCheck, generateMessage);

module.exports = router;
