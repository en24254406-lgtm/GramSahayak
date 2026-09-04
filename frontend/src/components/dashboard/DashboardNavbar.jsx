import { LogOut, Settings, User, Home } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function DashboardNavbar() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleSettings = () => {
    navigate("/settings");
  };

  const handleHome = () => {
    navigate("/");
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-red-700 via-red-600 to-orange-600 shadow-lg h-20 px-8 flex items-center justify-between"
    >
      <div className="flex items-center gap-4">
        <button
          onClick={handleHome}
          className="flex items-center gap-2 bg-white/20 hover:bg-white/30 transition px-4 py-2 rounded-xl backdrop-blur-sm text-white"
        >
          <Home size={18} />
          Home
        </button>
        <div className="h-8 w-px bg-white/30"></div>
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
            <User size={20} className="text-white" />
          </div>
          <div className="text-white">
            <h2 className="text-2xl font-bold">
              {t("nav.dashboard")}
            </h2>
            <p className="text-red-100 text-sm">
              {t("dashboard.welcome")} 👋
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={handleSettings}
          className="w-11 h-11 rounded-full bg-white/20 hover:bg-white/30 transition backdrop-blur-sm text-white flex items-center justify-center"
          title={t("nav.settings")}
        >
          <Settings size={20} />
        </button>

        <button 
          onClick={handleLogout}
          className="w-11 h-11 rounded-full bg-white/20 hover:bg-white/30 transition backdrop-blur-sm text-white flex items-center justify-center"
          title={t("nav.logout")}
        >
          <LogOut size={20} />
        </button>
      </div>
    </motion.header>
  );
}

export default DashboardNavbar;
