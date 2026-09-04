import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  ExternalLink,
  FileText,
  CheckCircle,
  Calendar,
  Building2,
  MapPin,
  DollarSign,
  Loader,
  Bot,
  X,
} from "lucide-react";
import { getScheme, getSchemes } from "../api/schemesApi";

function SchemeDetails() {
  const { t, i18n } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const [scheme, setScheme] = useState(null);
  const [recommended, setRecommended] = useState([]);
  const [recommendLoading, setRecommendLoading] = useState(true);
  const [recommendError, setRecommendError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // AI Modal state
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiFormValues, setAiFormValues] = useState({
    name: "",
    age: "",
    area: "",
    income: "",
    occupation: "",
  });
  const [aiRecommendation, setAiRecommendation] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    const fetchScheme = async () => {
      try {
        setLoading(true);
        const response = await getScheme(id);
        setScheme(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching scheme:", err);
        setError(t("schemeDetails.notFound"));
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchScheme();
  }, [id, t]);

  useEffect(() => {
    const fetchRecommended = async () => {
      try {
        setRecommendLoading(true);
        const response = await getSchemes();
        const filtered = response.data
          .filter((item) => item.id !== id)
          .slice(0, 3);
        setRecommended(filtered);
        setRecommendError(null);
      } catch (err) {
        console.error("Error fetching recommended schemes:", err);
        setRecommendError("Failed to load recommendations");
      } finally {
        setRecommendLoading(false);
      }
    };

    fetchRecommended();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader className="animate-spin text-red-600" size={48} />
          <p className="text-gray-600">{t("schemeDetails.loading")}</p>
        </div>
      </div>
    );
  }

  if (error || !scheme) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg mb-4">{error || t("schemeDetails.notFound")}</p>
          <button
            onClick={() => navigate("/dashboard")}
            className="bg-red-700 text-white px-6 py-2 rounded-xl hover:bg-red-800"
          >
            {t("schemeDetails.goToDashboard")}
          </button>
        </div>
      </div>
    );
  }

  const getText = (eng, mr) => (i18n.language === "mr" && mr ? mr : eng);

  const handleAiFormChange = (e) => {
    const { name, value } = e.target;
    setAiFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleAiRecommendation = async () => {
    if (!aiFormValues.name || !aiFormValues.age || !aiFormValues.area || !aiFormValues.income || !aiFormValues.occupation) {
      setAiRecommendation({
        message: "Please complete all fields to get AI recommendations.",
        type: "warning",
      });
      return;
    }

    setAiLoading(true);
    setAiRecommendation(null);

    try {
      // Call the backend API for AI recommendations
      const response = await fetch('/api/ai/recommend-schemes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          profile: aiFormValues,
          currentScheme: scheme
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setAiRecommendation({
          message: data.message || "Here are the AI-recommended schemes for you:",
          type: "success",
          schemes: data.schemes || []
        });
      } else {
        setAiRecommendation({
          message: data.error || "Failed to get AI recommendations. Please try again.",
          type: "error"
        });
      }
    } catch (error) {
      console.error("Error getting AI recommendations:", error);
      setAiRecommendation({
        message: "Network error. Please check your connection and try again.",
        type: "error"
      });
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-red-700 hover:text-red-800 mb-4"
          >
            <ArrowLeft size={20} />
            {t("schemeDetails.back")}
          </button>
        </div>
      </div>

      <div className="bg-white">
        <img
          src={scheme.image_url || "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1200"}
          alt={scheme.name}
          className="w-full h-96 object-cover"
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow mb-8">
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="bg-red-100 text-red-700 px-4 py-2 rounded-full font-semibold">
                  {getText(scheme.category, scheme.category_mr)}
                </span>
                <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
                  {getText(scheme.department, scheme.department_mr)}
                </span>
                <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
                  {scheme.status}
                </span>
              </div>

              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {getText(scheme.name, scheme.name_mr)}
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed">
                {getText(scheme.description, scheme.description_mr)}
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t("schemeDetails.keyInfo")}</h2>

              <div className="grid md:grid-cols-2 gap-6">
                {scheme.state && (
                  <div className="flex gap-4">
                    <MapPin className="text-red-600 shrink-0" size={24} />
                    <div>
                      <p className="text-gray-600 text-sm">{t("schemeDetails.state")}</p>
                      <p className="font-semibold text-gray-900">{scheme.state}</p>
                    </div>
                  </div>
                )}

                {scheme.target_audience && (
                  <div className="flex gap-4">
                    <Building2 className="text-red-600 shrink-0" size={24} />
                    <div>
                      <p className="text-gray-600 text-sm">{t("schemeDetails.targetAudience")}</p>
                      <p className="font-semibold text-gray-900">{getText(scheme.target_audience, scheme.target_audience_mr)}</p>
                    </div>
                  </div>
                )}

                {scheme.start_date && (
                  <div className="flex gap-4">
                    <Calendar className="text-red-600 shrink-0" size={24} />
                    <div>
                      <p className="text-gray-600 text-sm">{t("schemeDetails.startDate")}</p>
                      <p className="font-semibold text-gray-900">{scheme.start_date}</p>
                    </div>
                  </div>
                )}

                {scheme.deadline && (
                  <div className="flex gap-4">
                    <Calendar className="text-red-600 shrink-0" size={24} />
                    <div>
                      <p className="text-gray-600 text-sm">{t("schemeDetails.applicationDeadline")}</p>
                      <p className="font-semibold text-gray-900">{scheme.deadline}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <CheckCircle className="text-green-600" size={28} />
                {t("schemeDetails.eligibility")}
              </h2>
              <div className="prose prose-sm max-w-none">
                <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{getText(scheme.eligibility, scheme.eligibility_mr)}</p>
              </div>
            </div>

            {scheme.benefits && (
              <div className="bg-white rounded-2xl p-8 shadow mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <DollarSign className="text-green-600" size={28} />
                  {t("schemeDetails.benefits")}
                </h2>
                <div className="prose prose-sm max-w-none">
                  <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{getText(scheme.benefits, scheme.benefits_mr)}</p>
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl p-8 shadow mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="text-blue-600" size={28} />
                {t("schemeDetails.documents")}
              </h2>
              <div className="prose prose-sm max-w-none">
                <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{getText(scheme.documents_required, scheme.documents_required_mr)}</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{t("schemeDetails.applicationProcess")}</h2>
              <div className="prose prose-sm max-w-none">
                <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{getText(scheme.application_process, scheme.application_process_mr)}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-8 shadow sticky top-20">
              <h3 className="text-xl font-bold text-gray-900 mb-6">{t("schemeDetails.applyNow")}</h3>

              {scheme.official_website && (
                <a href={scheme.official_website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 w-full bg-linear-to-r from-red-700 to-orange-600 text-white px-6 py-4 rounded-xl hover:opacity-90 transition font-semibold mb-3">
                  {t("schemeDetails.officialWebsite")}
                  <ExternalLink size={18} />
                </a>
              )}

              {scheme.application_link && (
                <a href={scheme.application_link} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full bg-red-700 text-white px-6 py-4 rounded-xl hover:bg-red-800 transition font-semibold">
                  {t("schemeDetails.applyHere")}
                  <ExternalLink size={18} />
                </a>
              )}

              {!scheme.application_link && !scheme.official_website && (
                <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-3 rounded-xl text-sm">
                  {t("schemeDetails.contactForDetails")}
                </div>
              )}

              {scheme.admin_name && (
                <div className="mt-8 pt-8 border-t">
                  <p className="text-gray-600 text-sm mb-2">{t("schemeDetails.postedBy")}:</p>
                  <p className="font-semibold text-gray-900">{scheme.admin_name}</p>
                </div>
              )}

              {scheme.created_at && (
                <div className="mt-4 pt-0 border-t-0">
                  <p className="text-gray-600 text-xs">{new Date(scheme.created_at).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 pb-12">
          <div className="bg-white rounded-3xl shadow-xl p-8 mt-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Related Schemes</h2>
                <p className="text-gray-500 mt-1">Explore other schemes you may want to review.</p>
              </div>
            </div>

            {recommendLoading ? (
              <div className="text-center text-gray-500 py-8">Loading related schemes...</div>
            ) : recommendError ? (
              <div className="text-center text-red-500 py-8">{recommendError}</div>
            ) : recommended.length === 0 ? (
              <div className="text-center text-gray-500 py-8">No related schemes available.</div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {recommended.map((item) => (
                  <div key={item.id} className="border rounded-3xl p-5 hover:shadow-md transition">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{getText(item.name, item.name_mr)}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{getText(item.description, item.description_mr)}</p>
                    <Link
                      to={`/scheme/${item.id}`}
                      className="inline-flex items-center gap-2 text-red-700 font-semibold hover:underline"
                    >
                      View Details
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating AI Button */}
      <button
        onClick={() => setShowAIModal(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center z-50 hover:scale-110"
        title="Get AI Recommendations"
      >
        <Bot size={28} />
      </button>

      {/* AI Modal */}
      {showAIModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Bot className="text-purple-600" size={24} />
                AI Scheme Recommendation
              </h3>
              <button
                onClick={() => setShowAIModal(false)}
                className="text-gray-400 hover:text-gray-600 transition"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              <p className="text-gray-600 mb-6">
                Enter your details to get personalized scheme recommendations powered by AI.
              </p>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    name="name"
                    value={aiFormValues.name}
                    onChange={handleAiFormChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                  <input
                    name="age"
                    type="number"
                    value={aiFormValues.age}
                    onChange={handleAiFormChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    placeholder="Your age"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Area/District</label>
                  <input
                    name="area"
                    value={aiFormValues.area}
                    onChange={handleAiFormChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    placeholder="Your area or district"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Occupation</label>
                  <input
                    name="occupation"
                    value={aiFormValues.occupation}
                    onChange={handleAiFormChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    placeholder="Your occupation"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Annual Income (₹)</label>
                  <input
                    name="income"
                    type="number"
                    value={aiFormValues.income}
                    onChange={handleAiFormChange}
                    className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                    placeholder="Your annual income"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleAiRecommendation}
                disabled={aiLoading}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl hover:opacity-90 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {aiLoading ? (
                  <>
                    <Loader className="animate-spin" size={20} />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Bot size={20} />
                    Get AI Recommendations
                  </>
                )}
              </button>

              {aiRecommendation && (
                <div className={`mt-6 rounded-2xl border p-4 ${
                  aiRecommendation.type === "success" ? "bg-green-50 border-green-200" :
                  aiRecommendation.type === "error" ? "bg-red-50 border-red-200" :
                  "bg-yellow-50 border-yellow-200"
                }`}>
                  <p className={`text-sm ${
                    aiRecommendation.type === "success" ? "text-green-700" :
                    aiRecommendation.type === "error" ? "text-red-700" :
                    "text-yellow-700"
                  }`}>
                    {aiRecommendation.message}
                  </p>
                  
                  {aiRecommendation.schemes && aiRecommendation.schemes.length > 0 && (
                    <div className="mt-4 space-y-3">
                      {aiRecommendation.schemes.map((recScheme) => (
                        <div key={recScheme.id} className="bg-white rounded-xl p-3 border border-gray-200 hover:shadow-md transition">
                          <h4 className="font-semibold text-gray-900 mb-1">{getText(recScheme.name, recScheme.name_mr)}</h4>
                          <p className="text-sm text-gray-600 mb-2 line-clamp-2">{getText(recScheme.description, recScheme.description_mr)}</p>
                          <Link
                            to={`/scheme/${recScheme.id}`}
                            onClick={() => setShowAIModal(false)}
                            className="text-purple-600 text-sm font-semibold hover:underline"
                          >
                            View Details →
                          </Link>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SchemeDetails