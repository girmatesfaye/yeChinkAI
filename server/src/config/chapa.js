require("dotenv").config();

const chapaConfig = {
  secretKey: process.env.CHAPA_SECRET_KEY,
  publicKey: process.env.CHAPA_PUBLIC_KEY, // Useful if we verify on frontend too
  baseUrl: process.env.CHAPA_API_URL || "https://api.chapa.co/v1",
  currency: "ETB",
  // Helper to generate headers
  getHeaders: () => ({
    Authorization: `Bearer ${process.env.CHAPA_SECRET_KEY}`,
    "Content-Type": "application/json",
  }),
};

if (!chapaConfig.secretKey) {
  console.warn("⚠️ Warning: CHAPA_SECRET_KEY is missing in .env");
}

module.exports = chapaConfig;
