import axios from "axios";

// Point to your backend API
const API = axios.create({
  baseURL: "http://localhost:3000/api", // change to backend URL
});

export const getPlans = () => API.get("/plans/list-plans");
export const subscribeUser = (data) => API.post("/subscription/subscribe", data);
export const cancelSubscription = (userId) =>
  API.post(`/cancel-subscription`, { userId });
