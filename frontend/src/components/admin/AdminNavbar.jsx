import { Bell, LogOut, Settings } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

function AdminNavbar() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/admin");
  };

  const handleSettings = () => {
    navigate("/admin/settings");
  };

  return (
    <header className="bg-white shadow px-8 py-5 flex justify-between items-center">

      <div>

        <h1 className="text-3xl font-bold">
          {t("admin.dashboard")}
        </h1>

        <p className="text-gray-500">
          Welcome Administrator
        </p>

      </div>

      <div className="flex items-center gap-5">

        <Bell />

        <button 
          onClick={handleSettings}
          className="w-12 h-12 rounded-full bg-gray-100 hover:bg-red-50"
          title={t("nav.settings")}
        >
          <Settings className="mx-auto"/>
        </button>

        <button 
          onClick={handleLogout}
          className="w-12 h-12 rounded-full bg-gray-100 hover:bg-red-50"
          title={t("nav.logout")}
        >
          <LogOut className="mx-auto"/>
        </button>

      </div>

    </header>
  );
}

export default AdminNavbar;
