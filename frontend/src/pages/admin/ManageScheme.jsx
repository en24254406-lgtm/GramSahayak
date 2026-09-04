import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
  Loader2,
  ArrowLeft,
  Filter,
  FolderOpen,
  LayoutGrid,
} from "lucide-react";
import { getSchemes, deleteScheme } from "../../api/schemesApi";
import { useTranslation } from "react-i18next";

function ManageSchemes() {
  const { t } = useTranslation();
  const [schemes, setSchemes] = useState([]);
  const [filteredSchemes, setFilteredSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleting, setDeleting] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSchemes();
  }, []);

  const fetchSchemes = async () => {
    try {
      setLoading(true);
      const response = await getSchemes();
      setSchemes(response.data);
      setFilteredSchemes(response.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching schemes:", err);
      setError("Failed to load schemes");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    const filtered = schemes.filter(
      (scheme) =>
        scheme.name.toLowerCase().includes(term.toLowerCase()) ||
        scheme.department.toLowerCase().includes(term.toLowerCase()) ||
        scheme.category.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredSchemes(filtered);
  };

  const handleDelete = async (schemeId) => {
    if (!window.confirm("Are you sure you want to delete this scheme?")) {
      return;
    }

    try {
      setDeleting(schemeId);
      await deleteScheme(schemeId);
      setSchemes(schemes.filter((s) => s.id !== schemeId));
      setFilteredSchemes(filteredSchemes.filter((s) => s.id !== schemeId));
      alert("Scheme deleted successfully");
    } catch (err) {
      console.error("Error deleting scheme:", err);
      alert("Failed to delete scheme");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="space-y-6">

      {/* Top Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-red-700 via-red-600 to-orange-600 rounded-2xl shadow-xl p-6 text-white"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/admin/dashboard")}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 transition px-4 py-2 rounded-xl backdrop-blur-sm"
            >
              <ArrowLeft size={20} />
              {t("admin.back")}
            </button>
            <div className="h-8 w-px bg-white/30"></div>
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                <FolderOpen size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold">
                  {t("admin.manageSchemes")}
                </h1>
                <p className="text-red-100 text-sm mt-1">
                  Total Schemes: <span className="font-semibold text-white">{schemes.length}</span>
                </p>
              </div>
            </div>
          </div>

          <Link
            to="/admin/add-scheme"
            className="inline-flex items-center gap-2 bg-white text-red-700 px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Plus size={20} />
            {t("admin.addScheme")}
          </Link>
        </div>
      </motion.div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-2"
        >
          {error}
        </motion.div>
      )}

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
      >
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-red-500 focus:ring-4 focus:ring-red-100 outline-none transition-all duration-300"
            placeholder="Search schemes by name, department, or category..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <Filter size={18} className="text-gray-400" />
          </div>
        </div>
      </motion.div>

      {/* Schemes Grid */}
      {loading ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-2xl shadow-lg p-12 border border-gray-100"
        >
          <div className="flex flex-col items-center justify-center gap-4">
            <Loader2 className="animate-spin text-red-600" size={48} />
            <p className="text-gray-500 text-lg">Loading schemes...</p>
          </div>
        </motion.div>
      ) : filteredSchemes.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-2xl shadow-lg p-12 border border-gray-100 text-center"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
              <Filter size={40} className="text-gray-400" />
            </div>
            <p className="text-gray-500 text-lg">No schemes found</p>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                  <th className="text-left py-5 px-6 font-semibold text-gray-700">Scheme Name</th>
                  <th className="text-center py-5 px-6 font-semibold text-gray-700">Department</th>
                  <th className="text-center py-5 px-6 font-semibold text-gray-700">Category</th>
                  <th className="text-center py-5 px-6 font-semibold text-gray-700">Status</th>
                  <th className="text-center py-5 px-6 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSchemes.map((scheme, index) => (
                  <motion.tr
                    key={scheme.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-red-50 hover:to-orange-50 transition-all duration-200"
                  >
                    <td className="py-5 px-6">
                      <div>
                        <p className="font-semibold text-gray-900 text-lg">{scheme.name}</p>
                        {scheme.admin_name && (
                          <p className="text-sm text-gray-500 mt-1">
                            Posted by: <span className="text-red-600">{scheme.admin_name}</span>
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="text-center px-6">
                      <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-medium text-sm">
                        {scheme.department}
                      </span>
                    </td>
                    <td className="text-center px-6">
                      <span className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-lg font-medium text-sm">
                        {scheme.category}
                      </span>
                    </td>
                    <td className="text-center px-6">
                      <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm ${
                        scheme.status === 'active' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        <span className={`w-2 h-2 rounded-full ${
                          scheme.status === 'active' ? 'bg-green-500' : 'bg-gray-500'
                        }`}></span>
                        {scheme.status}
                      </span>
                    </td>
                    <td className="px-6">
                      <div className="flex items-center justify-center gap-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => navigate(`/scheme/${scheme.id}`)}
                          className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition"
                          title={t("admin.view")}
                        >
                          <Eye size={18} />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => navigate(`/admin/edit-scheme/${scheme.id}`)}
                          className="p-2 bg-orange-100 text-orange-600 rounded-lg hover:bg-orange-200 transition"
                          title={t("admin.edit")}
                        >
                          <Pencil size={18} />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleDelete(scheme.id)}
                          disabled={deleting === scheme.id}
                          className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
                          title={t("admin.delete")}
                        >
                          {deleting === scheme.id ? (
                            <Loader2 size={18} className="animate-spin" />
                          ) : (
                            <Trash2 size={18} />
                          )}
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

    </div>
  );
}

export default ManageSchemes;
