import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Plus, Trash2, Send, Bell } from "lucide-react";
import { createNotification, getNotifications, deleteNotification } from "../../api/adminApi";
import AdminLayout from "../../components/admin/AdminLayout";

function Notifications() {
  const { t } = useTranslation();
  const [notifications, setNotifications] = useState([]);
  const [newNotification, setNewNotification] = useState({
    title: "",
    message: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [loadingList, setLoadingList] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSendNotification = async (e) => {
    e.preventDefault();
    if (!newNotification.title || !newNotification.message) {
      alert("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("title", newNotification.title);
      formData.append("message", newNotification.message);
      if (imageFile) formData.append("image", imageFile);

      await createNotification(formData);

      // refresh list
      const res = await getNotifications();
      setNotifications(res.data || []);
      setNewNotification({ title: "", message: "" });
      setImageFile(null);
      alert("Notification sent successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to send notification");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteNotification = async (id) => {
    if (window.confirm("Are you sure you want to delete this notification?")) {
      try {
        await deleteNotification(id);
        setNotifications(notifications.filter((n) => n.id !== id));
      } catch (err) {
        console.error("Failed to delete notification", err);
        alert("Failed to delete notification");
      }
    }
  };

  useEffect(() => {
    const load = async () => {
      setLoadingList(true);
      try {
        const res = await getNotifications();
        setNotifications(res.data || []);
      } catch (err) {
        console.error("Failed to load notifications", err);
      } finally {
        setLoadingList(false);
      }
    };
    load();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) setImageFile(file);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Bell size={32} className="text-red-600" />
          <h1 className="text-3xl font-bold">{t("admin.notifications")}</h1>
        </div>

        {/* Add Notification Form */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{t("admin.addNotification")}</h2>
          <form onSubmit={handleSendNotification} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">{t("admin.notificationTitle")}</label>
              <input
                type="text"
                value={newNotification.title}
                onChange={(e) => setNewNotification({ ...newNotification, title: e.target.value })}
                className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-red-600"
                placeholder="Enter notification title"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">{t("admin.notificationMessage")}</label>
              <textarea
                value={newNotification.message}
                onChange={(e) => setNewNotification({ ...newNotification, message: e.target.value })}
                className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-red-600 h-32"
                placeholder="Enter notification message"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Image (optional)</label>
              <input type="file" accept="image/*" onChange={handleImageChange} />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-red-700 text-white px-6 py-3 rounded-lg hover:bg-red-800 transition flex items-center gap-2 disabled:opacity-50"
            >
              <Send size={18} />
              {t("admin.sendNotification")}
            </button>
          </form>
        </div>

        {/* Notifications List */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Notifications</h2>
          {notifications.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No notifications sent yet</p>
          ) : (
            <div className="space-y-4">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className="border rounded-xl p-4 flex justify-between items-start"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{notification.title}</h3>
                    <p className="text-gray-600 mt-1">{notification.message}</p>
                    <p className="text-sm text-gray-400 mt-2">
                      {new Date(notification.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDeleteNotification(notification.id)}
                    className="text-red-600 hover:text-red-800 ml-4"
                    title={t("admin.delete")}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

export default Notifications;
