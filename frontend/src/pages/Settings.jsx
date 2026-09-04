import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../api/usersApi";

function Settings() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Password change state
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Profile update state
  const [profileData, setProfileData] = useState({
    fullName: "",
    mobile: "",
  });

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await getCurrentUser();
      setUser(response.data);
      setProfileData({
        fullName: response.data.full_name || "",
        mobile: response.data.mobile || "",
      });
    } catch (err) {
      console.error("Error fetching user:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    // TODO: Implement password change API call
    alert("Password change functionality will be implemented with backend");
    setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    // TODO: Implement profile update API call
    alert("Profile update functionality will be implemented with backend");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">{t("settings.title")}</h1>

        {/* Language Settings */}
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{t("settings.language")}</h2>
          <div className="flex items-center gap-4">
            <select
              value={i18n.language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-red-600"
            >
              <option value="en">English</option>
              <option value="mr">मराठी</option>
            </select>
          </div>
        </div>

        {/* Change Password */}
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{t("settings.changePassword")}</h2>
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">{t("settings.currentPassword")}</label>
              <input
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-red-600"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">{t("settings.newPassword")}</label>
              <input
                type="password"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-red-600"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">{t("settings.confirmPassword")}</label>
              <input
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-red-600"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-red-700 text-white px-6 py-3 rounded-lg hover:bg-red-800 transition"
            >
              {t("settings.updatePassword")}
            </button>
          </form>
        </div>

        {/* Edit Profile */}
        <div className="bg-white rounded-2xl shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{t("settings.editProfile")}</h2>
          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">{t("settings.fullName")}</label>
              <input
                type="text"
                value={profileData.fullName}
                onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })}
                className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-red-600"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">{t("settings.mobile")}</label>
              <input
                type="tel"
                value={profileData.mobile}
                onChange={(e) => setProfileData({ ...profileData, mobile: e.target.value })}
                className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>
            <button
              type="submit"
              className="bg-red-700 text-white px-6 py-3 rounded-lg hover:bg-red-800 transition"
            >
              {t("settings.updateProfile")}
            </button>
          </form>
        </div>

        {/* Account Info */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Account Information</h2>
          <div className="space-y-2">
            <p><span className="font-medium">Email:</span> {user?.email}</p>
            <p><span className="font-medium">Role:</span> {user?.role}</p>
            {user?.created_at && (
              <p><span className="font-medium">Member Since:</span> {new Date(user.created_at).toLocaleDateString()}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;
