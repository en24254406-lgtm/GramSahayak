import { Search } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { searchSchemes } from "../../api/schemesApi";
import { useTranslation } from "react-i18next";

function DashboardSearch() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (query.length > 2) {
      setLoading(true);
      try {
        const response = await searchSchemes(query);
        setResults(response.data || []);
        setShowResults(true);
      } catch (err) {
        console.error("Search failed:", err);
        setResults([]);
      } finally {
        setLoading(false);
      }
    } else {
      setResults([]);
      setShowResults(false);
    }
  };

  // Auto-search as user types (debounced)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (query.length > 2) {
        handleSearch();
      } else {
        setResults([]);
        setShowResults(false);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [query]);

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleSchemeClick = (schemeId) => {
    navigate(`/scheme/${schemeId}`);
    setShowResults(false);
    setQuery("");
  };

  return (
    <div className="mt-8 bg-white rounded-2xl shadow p-6 relative">

      <h2 className="text-xl font-bold mb-5">
        {t("schemes.title")}
      </h2>

      <div className="flex">

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={t("schemes.searchPlaceholder")}
          className="flex-1 border rounded-l-xl p-4 outline-none"
        />

        <button 
          onClick={handleSearch}
          className="bg-red-700 text-white px-8 rounded-r-xl hover:bg-red-800 flex items-center justify-center"
          disabled={loading}
        >
          {loading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
          ) : (
            <Search />
          )}
        </button>

      </div>

      {showResults && (
        <div className="absolute top-full left-6 right-6 bg-white border rounded-xl mt-2 shadow-lg z-10 max-h-96 overflow-y-auto">
          {loading ? (
            <div className="p-4 text-center text-gray-500">Searching...</div>
          ) : results.length > 0 ? (
            results.map((scheme) => (
              <div
                key={scheme.id}
                onClick={() => handleSchemeClick(scheme.id)}
                className="p-4 hover:bg-gray-100 cursor-pointer border-b last:border-b-0"
              >
                <h4 className="font-medium">{scheme.name}</h4>
                <p className="text-sm text-gray-500">{scheme.department}</p>
              </div>
            ))
          ) : query.length > 2 ? (
            <div className="p-4 text-center text-gray-500">No schemes found</div>
          ) : null}
        </div>
      )}

    </div>
  );
}

export default DashboardSearch;
