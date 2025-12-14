import axios from "axios";

// Access token from localStorage or context if needed
const getAuthHeaders = () => {
  const token = localStorage.getItem("token"); // Assuming you store token here
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

const API_URL = "http://localhost:5000/api/v1/payment";

export const initializeTransaction = async (packageId) => {
  try {
    const response = await axios.post(
      `${API_URL}/pay`,
      { packageId },
      getAuthHeaders()
    );
    if (response.data.tx_ref) {
      localStorage.setItem("pending_tx_ref", response.data.tx_ref);
    }
    return response.data; // { checkout_url: ..., tx_ref: ... }
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to initialize payment"
    );
  }
};

export const verifyTransaction = async (tx_ref) => {
  try {
    const response = await axios.get(
      `${API_URL}/verify/${tx_ref}`,
      getAuthHeaders()
    );
    return response.data; // { status: 'success', message: ... }
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to verify payment"
    );
  }
};
