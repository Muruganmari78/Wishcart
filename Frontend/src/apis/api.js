import axios from "axios";
const BASE_URL = "http://localhost:5000/api";

export const getCart = async (userId) => {
  const res = await axios.get(`${BASE_URL}/cart/${userId}`);
  return res.data;
};
// ... other APIs already in place
export const getOrderHistory = async (userId) => {
  const res = await axios.get(`${BASE_URL}/orders/history/${userId}`);
  return res.data;
};
