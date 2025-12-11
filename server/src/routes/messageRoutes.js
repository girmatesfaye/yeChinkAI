// server/src/routes/messageRoutes.js
const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/authMiddleware");
const { creditCheck } = require("../middlewares/creditCheck");
const {
  createMessage,
  getMessageBySlug,
  getUserHistory,
} = require("../controllers/messageController");

// Private Routes
router.post("/create", protect, creditCheck, createMessage);
router.get("/history", protect, getUserHistory);

// Public Route
// WARNING: This route handles dynamic slugs, so it must be placed AFTER specific routes like 'history' and 'create'
router.get("/:slug", getMessageBySlug);

module.exports = router;
