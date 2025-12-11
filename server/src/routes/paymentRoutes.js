const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/authMiddleware");
const {
  initializePayment,
  verifyPayment,
} = require("../controllers/paymentController");

// POST /api/v1/payment/pay
router.post("/pay", protect, initializePayment);

// GET /api/v1/payment/verify/:tx_ref (Called by Chapa or Frontend)
router.get("/verify/:tx_ref", verifyPayment);

module.exports = router;
