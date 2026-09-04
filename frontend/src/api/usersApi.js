import API from "./axios";

export const getUsers = () => API.get("/users");

export const getUser = (id) => API.get(`/users/${id}`);

export const deleteUser = (id) => API.delete(`/users/${id}`);

export const getCurrentUser = () => API.get("/users/me");
