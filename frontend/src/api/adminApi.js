import API from "./axios";

export const createAdmin = (data) => API.post("/admin/create", data);

export const getAdmins = () => API.get("/admin/list");

export const deleteAdmin = (id) => API.delete(`/admin/${id}`);

export const createNotification = (formData) =>
	API.post("/admin/notifications", formData, {
		headers: { "Content-Type": "multipart/form-data" },
	});

export const getNotifications = () => API.get("/notifications");

export const deleteNotification = (id) => API.delete(`/admin/notifications/${id}`);
