const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    // Using email as primary identifier for Google Auth
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    googleId: { type: String }, // Optional if you add other auth methods later
    picture: { type: String },
    password: { type: String }, // For email/password auth

    // Credit System
    credits: { type: Number, default: 5 }, // Signup Bonus

    // Banking Info for the "Copy" feature
    paymentAccount: {
      provider: {
        type: String,
        enum: ["Telebirr", "CBE", "BOA", ""],
        default: "",
      },
      number: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
