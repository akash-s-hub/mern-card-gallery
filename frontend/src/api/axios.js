import axios from "axios";

const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000")
  .replace(/\/+$/, ""); // remove a trailing slash, so we don't get "//api"

const api = axios.create({
  baseURL: `${BASE_URL}/api`,
  timeout: 90000, // a sleeping Render server can take about a minute to wake up
});

export default api;