import api from "./axios";

export const getCards = () => api.get("/cards").then((res) => res.data);
export const getCard = (id) => api.get(`/cards/${id}`).then((res) => res.data);
export const createCard = (formData) => api.post("/cards", formData).then((res) => res.data);
export const updateCard = (id, formData) => api.put(`/cards/${id}`, formData).then((res) => res.data);
export const deleteCard = (id) => api.delete(`/cards/${id}`).then((res) => res.data);