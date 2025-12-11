const creditCheck = (req, res, next) => {
  if (req.user && req.user.credits > 0) {
    next();
  } else {
    res.status(402).json({
      message: "Insufficient credits",
      error: "CREDIT_LIMIT_REACHED",
      buyUrl: "/dashboard/buy-credits",
    });
  }
};

module.exports = { creditCheck };
