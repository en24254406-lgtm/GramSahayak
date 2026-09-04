import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Search, Filter, ArrowLeft, FolderOpen } from "lucide-react";
import { getSchemes, getSchemesByCategory, searchSchemes } from "../api/schemesApi";
import SchemeCard from "../components/SchemeCard";

function Schemes() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || "");

  const fetchSchemes = async () => {
    try {
      setLoading(true);
      let response;
      
      if (selectedCategory) {
        response = await getSchemesByCategory(selectedCategory);
      } else {
        response = await getSchemes();
      }
      
      setSchemes(response.data || []);
    } catch (err) {
      console.error("Error fetching schemes:", err);
      setSchemes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.length > 2) {
      try {
        const response = await searchSchemes(query);
        setSchemes(response.data || []);
      } catch (err) {
        console.error("Search failed:", err);
        setSchemes([]);
      }
    } else if (query.length === 0) {
      fetchSchemes();
    }
  };

  // Handle URL search parameter
  useEffect(() => {
    const searchParam = searchParams.get("search");
    if (searchParam && searchParam.length > 2) {
      setSearchQuery(searchParam);
      searchSchemes(searchParam).then(response => {
        setSchemes(response.data || []);
        setLoading(false);
      }).catch(err => {
        console.error("Search failed:", err);
        setSchemes([]);
        setLoading(false);
      });
    } else {
      fetchSchemes();
    }
  }, [searchParams]); // eslint-disable-line react-hooks/exhaustive-deps

  // Handle category changes
  useEffect(() => {
    if (!searchParams.get("search")) {
      fetchSchemes();
    }
  }, [selectedCategory]); // eslint-disable-line react-hooks/exhaustive-deps

  const categories = [
    "Savings Scheme",
    "Girl Child Savings Scheme",
    "Savings & Tax-Saving Investment Scheme",
    "Long-Term Savings & Tax-Saving Scheme",
    "Savings & Monthly Income Scheme",
    "Savings / Investment Scheme",
    "Savings / Fixed Deposit Scheme",
    "Rural Postal Life Insurance (RPLI) – Whole Life Assurance",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-red-700 via-red-600 to-orange-600 shadow-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 transition px-4 py-2 rounded-xl backdrop-blur-sm text-white"
            >
              <ArrowLeft size={20} />
              Back
            </button>
            <div className="h-8 w-px bg-white/30"></div>
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                <FolderOpen size={24} className="text-white" />
              </div>
              <div className="text-white">
                <h1 className="text-3xl font-bold">
                  {t("schemes.title")}
                </h1>
                <p className="text-red-100 mt-2">
                  {t("schemes.subtitle")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Search and Filter */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 flex items-center border-2 border-gray-200 rounded-xl px-4 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100 transition-all">
              <Search size={20} className="text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearch}
                placeholder={t("schemes.searchPlaceholder")}
                className="p-3 outline-none w-full text-gray-700 placeholder-gray-400"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <Filter size={20} className="text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="p-3 border-2 border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 bg-white text-gray-700 font-medium transition-all"
              >
                <option value="">{t("schemes.allCategories")}</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Info */}
        {!loading && (
          <div className="mb-6">
            <p className="text-gray-600">
              {selectedCategory ? (
                <span>Showing schemes in <strong>{selectedCategory}</strong> ({schemes.length} found)</span>
              ) : searchQuery ? (
                <span>Search results for <strong>"{searchQuery}"</strong> ({schemes.length} found)</span>
              ) : (
                <span>Showing all schemes ({schemes.length} total)</span>
              )}
            </p>
          </div>
        )}

        {/* Schemes Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
          </div>
        ) : schemes.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
            <div className="text-gray-400 mb-4">
              <Search size={48} className="mx-auto" />
            </div>
            <p className="text-gray-600 text-lg">{t("schemes.noSchemes")}</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("");
              }}
              className="mt-4 text-red-600 font-medium hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {schemes.map((scheme) => (
              <SchemeCard key={scheme.id} scheme={scheme} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Schemes;