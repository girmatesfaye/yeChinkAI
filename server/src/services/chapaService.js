const axios = require("axios");
const chapaConfig = require("../config/chapa");
/**
 * Initialize a transaction with Chapa
 * @param {Object} data - { amount, email, first_name, last_name, tx_ref, callback_url, return_url }
 */
const initializeTransaction = async (data) => {
  try {
    const response = await axios.post(
      `${chapaConfig.baseUrl}/transaction/initialize`,
      {
        ...data,
        currency: chapaConfig.currency,
      },
      { headers: chapaConfig.getHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error("Chapa Init Error:", error.response?.data || error.message);
    throw new Error("Failed to initialize payment with Chapa");
  }
};

/**
 * Verify a transaction
 * @param {String} tx_ref
 */
const verifyTransaction = async (tx_ref) => {
  try {
    const response = await axios.get(
      `${chapaConfig.baseUrl}/transaction/verify/${tx_ref}`,
      { headers: chapaConfig.getHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error("Chapa Verify Error:", error.response?.data || error.message);
    throw new Error("Failed to verify payment with Chapa");
  }
};

module.exports = {
  initializeTransaction,
  verifyTransaction,
};
