const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const { errorHandler } = require("./middlewares/errorHandler"); // Import

// Routes
const authRoutes = require("./routes/authRoutes");
const aiRoutes = require("./routes/aiRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const messageRoutes = require("./routes/messageRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Mount Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/ai", aiRoutes);
app.use("/api/v1/payment", paymentRoutes);
app.use("/api/v1/message", messageRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Attach Global Error Handler (Must be last)
app.use(errorHandler);

module.exports = app;
