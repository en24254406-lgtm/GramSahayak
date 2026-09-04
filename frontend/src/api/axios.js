import axios from "axios";

const API = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use((config) => {
  // Try admin token first, then fallback to regular token
  const adminToken = localStorage.getItem("admin_token");
  const token = localStorage.getItem("token");
  const authToken = adminToken || token;

  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

export default API;
