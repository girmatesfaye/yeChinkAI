const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    slug: { type: String, unique: true, required: true }, // Short URL ID (e.g., 'Xy9Az')

    recipientName: String,
    relationship: String,
    originalReason: String,
    generatedText: String,

    tone: String,
    amount: Number,

    theme: { type: String, default: "default" }, // 'church', 'rainy', 'modern'
    views: { type: Number, default: 0 }, // Track how many times Uncle opened it
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", MessageSchema);
