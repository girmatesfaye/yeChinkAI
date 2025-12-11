import axios from "axios";
import { getToken } from "./authService";

const API_URL = "http://localhost:5000/api/v1/message";

// Create a new message (Private)
export const createMessage = async (messageData) => {
  const token = getToken();
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.post(`${API_URL}/create`, messageData, config);
  return response.data;
};

// Get a message by detailed slug (Public)
export const getMessageBySlug = async (slug) => {
  const response = await axios.get(`${API_URL}/${slug}`);
  return response.data;
};

// Get user history (Private)
export const getUserHistory = async () => {
  const token = getToken();
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.get(`${API_URL}/history`, config);
  return response.data;
};
