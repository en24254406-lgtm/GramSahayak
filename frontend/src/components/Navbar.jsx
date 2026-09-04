import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, User, Globe, LogOut, Settings, Bell } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const { t, i18n } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const navLinks = [
    { name: t("nav.home"), path: "/" },
    { name: t("nav.schemes"), path: "/schemes" },
    { name: t("nav.about"), path: "/about" },
    { name: t("nav.contact"), path: "/contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-md"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-linear-to-r from-red-700 to-orange-600 flex items-center justify-center text-white font-bold text-xl">
              📮
            </div>

            <div>
              <h1 className="text-2xl font-bold text-red-700">
                PostSahay
              </h1>
              <p className="text-xs text-gray-500">
                Government Scheme Portal
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  isActive
                    ? "text-red-700 font-semibold"
                    : "text-gray-700 hover:text-red-700 transition"
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-4">

            {/* Notification Icon */}
            <Link
              to="/notifications"
              className="p-3 rounded-full bg-gray-100 hover:bg-red-100 transition relative"
              title="Notifications"
            >
              <Bell size={20} className="text-gray-600 hover:text-red-600" />
            </Link>

            {/* Language Selector */}
            <div className="flex items-center gap-2 border border-gray-300 rounded-full px-3 py-2">
              <Globe size={18} className="text-gray-600" />

              <select
                value={i18n.language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="bg-transparent outline-none text-sm cursor-pointer"
              >
                <option value="en">English</option>
                <option value="mr">मराठी</option>
              </select>
            </div>

            {/* Admin Login */}
            <Link
              to="/admin"
              className="flex items-center gap-2 px-5 py-2 border border-red-600 rounded-full text-red-700 hover:bg-red-50 transition"
            >
              <User size={18} />
              Admin
            </Link>

          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden"
          >
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-white shadow-lg"
        >
          <div className="flex flex-col px-6 py-5 gap-5">

            {navLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className="text-gray-700 hover:text-red-700"
              >
                {item.name}
              </NavLink>
            ))}

            {/* Mobile Language */}
            <select
              value={i18n.language}
              onChange={(e) => changeLanguage(e.target.value)}
              className="border rounded-lg p-3"
            >
              <option value="en">English</option>
              <option value="mr">मराठी</option>
            </select>

            {/* Mobile Notification */}
            <Link
              to="/notifications"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 text-gray-700 hover:text-red-700"
            >
              <Bell size={20} />
              Notifications
            </Link>

            {/* Mobile Admin Login */}
            <Link
              to="/admin"
              onClick={() => setIsOpen(false)}
              className="border border-red-700 rounded-lg py-3 text-center text-red-700 flex items-center justify-center gap-2"
            >
              <User size={20} />
              Admin
            </Link>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}

export default Navbar;