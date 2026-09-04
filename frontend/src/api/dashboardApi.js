import API from "./axios";

export const getDashboardStats = () => API.get("/dashboard/stats");

export const getRecentSchemes = () => API.get("/dashboard/recent-schemes");

export const getRecentUsers = () => API.get("/dashboard/recent-users");

export const getSchemesByCategory = () =>
  API.get("/dashboard/schemes-by-category");
