const Transaction = require("../models/Transaction");
const User = require("../models/User");
const chapaService = require("../services/chapaService"); // Import the service

exports.initializePayment = async (req, res, next) => {
  const { packageId } = req.body;
  const user = req.user;

  const packages = {
    "10_credits": { cost: 50, credits: 10 },
    "25_credits": { cost: 100, credits: 25 },
    "50_credits": { cost: 175, credits: 50 },
  };

  const selectedPackage = packages[packageId];
  if (!selectedPackage) {
    return res.status(400).json({ message: "Invalid package" });
  }

  const tx_ref = `tx-yechink-${Date.now()}`;

  try {
    // 1. Create Pending Transaction in DB
    await Transaction.create({
      userId: user._id,
      tx_ref,
      amount: selectedPackage.cost,
      creditsPurchased: selectedPackage.credits,
    });

    // 2. Call Service
    const chapaResponse = await chapaService.initializeTransaction({
      amount: selectedPackage.cost,
      email: user.email,
      first_name: user.name.split(" ")[0],
      last_name: user.name.split(" ")[1] || "User",
      tx_ref: tx_ref,
      callback_url: `http://localhost:5000/api/v1/payment/verify/${tx_ref}`,
      return_url: "http://localhost:5173/dashboard/success",
    });

    console.log("Chapa Response in Controller:", chapaResponse);

    // Check if checkout_url exists directly or nested
    const checkout_url =
      chapaResponse.data?.checkout_url || chapaResponse.checkout_url;

    res.json({
      checkout_url: checkout_url,
      tx_ref: tx_ref,
    });
  } catch (error) {
    next(error); // Pass to global error handler
  }
};

exports.verifyPayment = async (req, res, next) => {
  const { tx_ref } = req.params;

  try {
    // 1. Call Service
    const chapaData = await chapaService.verifyTransaction(tx_ref);

    if (chapaData.status === "success") {
      const transaction = await Transaction.findOne({ tx_ref });

      if (!transaction || transaction.status === "success") {
        return res.json({
          status: "success",
          message: "Transaction already processed",
        });
      }

      // Update DB
      transaction.status = "success";
      await transaction.save();

      await User.findByIdAndUpdate(transaction.userId, {
        $inc: { credits: transaction.creditsPurchased },
      });

      return res.json({ status: "success", message: "Payment verified!" });
    } else {
      return res.json({ status: "failed" });
    }
  } catch (error) {
    next(error);
  }
};
