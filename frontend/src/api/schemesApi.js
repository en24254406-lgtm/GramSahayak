import API from "./axios";

export const getSchemes = () => API.get("/schemes");

export const getScheme = (id) => API.get(`/schemes/${id}`);

export const createScheme = (data) => API.post("/schemes", data);

export const updateScheme = (id, data) => API.put(`/schemes/${id}`, data);

export const deleteScheme = (id) => API.delete(`/schemes/${id}`);

export const getSchemesByCategory = (category) =>
  API.get(`/schemes/category/${category}`);

export const searchSchemes = (query) => API.get(`/schemes/search/${query}`);
