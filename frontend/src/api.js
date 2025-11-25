import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost", // Nginx will route /api/*
});

// Add token automatically when available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
