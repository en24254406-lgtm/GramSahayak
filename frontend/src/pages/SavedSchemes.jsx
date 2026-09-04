import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getScheme } from "../api/schemesApi";
import SchemeCard from "../components/SchemeCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function SavedSchemes() {
  const { t } = useTranslation();
  const [savedSchemes, setSavedSchemes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSavedSchemes = async () => {
      try {
        const savedIds = JSON.parse(localStorage.getItem("savedSchemes") || "[]");
        
        if (savedIds.length === 0) {
          setSavedSchemes([]);
          setLoading(false);
          return;
        }

        const schemePromises = savedIds.map((id) => getScheme(id));
        const responses = await Promise.all(schemePromises);
        
        setSavedSchemes(responses.map((r) => r.data));
      } catch (err) {
        console.error("Error fetching saved schemes:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedSchemes();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">{t("saved.title")}</h1>

          {savedSchemes.length === 0 ? (
            <div className="bg-white rounded-2xl shadow p-12 text-center">
              <p className="text-gray-600 text-lg mb-4">
                {t("saved.empty")}
              </p>
              <p className="text-gray-500">
                {t("saved.emptyDesc")}
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedSchemes.map((scheme) => (
                <SchemeCard key={scheme.id} scheme={scheme} />
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}

export default SavedSchemes;
