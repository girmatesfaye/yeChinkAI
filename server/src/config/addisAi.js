require("dotenv").config();

const addisAiConfig = {
  apiKey: process.env.ADDIS_AI_KEY,
  // If you are using OpenAI as a placeholder for Addis AI:
  baseUrl:
    process.env.ADDIS_AI_URL || "https://api.openai.com/v1/chat/completions",
  model: "gpt-3.5-turbo", // Change this to the specific Addis AI model ID
  defaultParams: {
    temperature: 0.7,
    max_tokens: 300,
  },
};

if (!addisAiConfig.apiKey) {
  console.warn("⚠️ Warning: ADDIS_AI_KEY is missing in .env");
}

module.exports = addisAiConfig;
