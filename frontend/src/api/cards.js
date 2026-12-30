import axios from "axios"

const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

const api = axios.create({ baseURL: `${BASE}/api` });

export const getCards = () => api.get("/cards").then(response => response.data);
export const getCard = (id) => api.get(`/cards/${id}`).then(response => response.data);
export const createCard = (formData) => api.post("/cards", formData).then(response => response.data);
export const updateCard = (id, formData) => api.put(`/cards/${id}`, formData).then(response => response.data);
export const deleteCard = (id) => api.delete(`/cards/${id}`).then(response => response.data);

// same host as your API, without /api
export const fileUrl = (p) => (!p ? '' : p.startsWith('http') ? p : `${BASE}${p}`)