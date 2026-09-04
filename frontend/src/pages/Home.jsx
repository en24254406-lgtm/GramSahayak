import { useState } from "react";
import { Bot, X, Loader } from "lucide-react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import FeaturedSchemes from "../components/FeaturedSchemes";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";

function Home() {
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
      const response = await fetch('/api/ai/recommend-schemes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          profile: aiFormValues,
          currentScheme: null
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
    <>
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedSchemes />
      <HowItWorks />
      <Features />
      <Footer />

      {/* AI Recommendation Button */}
      <button
        onClick={() => setShowAIModal(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center z-50"
        title="Get AI Recommendations"
      >
        <Bot size={28} />
      </button>

      {/* AI Recommendation Modal */}
      {showAIModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white rounded-t-2xl border-b p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">AI Scheme Recommendations</h2>
              <button
                onClick={() => {
                  setShowAIModal(false);
                  setAiRecommendation(null);
                  setAiFormValues({ name: "", age: "", area: "", income: "", occupation: "" });
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              {!aiRecommendation ? (
                <div className="space-y-4">
                  <p className="text-gray-600 mb-6">Tell us about yourself to get personalized government scheme recommendations powered by AI.</p>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={aiFormValues.name}
                      onChange={handleAiFormChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                    <input
                      type="number"
                      name="age"
                      value={aiFormValues.age}
                      onChange={handleAiFormChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Enter your age"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Area/District</label>
                    <input
                      type="text"
                      name="area"
                      value={aiFormValues.area}
                      onChange={handleAiFormChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Enter your area or district"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Occupation</label>
                    <input
                      type="text"
                      name="occupation"
                      value={aiFormValues.occupation}
                      onChange={handleAiFormChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Enter your occupation"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Annual Income (₹)</label>
                    <input
                      type="number"
                      name="income"
                      value={aiFormValues.income}
                      onChange={handleAiFormChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Enter your annual income"
                    />
                  </div>

                  <button
                    onClick={handleAiRecommendation}
                    disabled={aiLoading}
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-3 rounded-xl font-semibold hover:from-red-700 hover:to-red-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {aiLoading ? (
                      <>
                        <Loader className="animate-spin" size={20} />
                        Analyzing your profile...
                      </>
                    ) : (
                      "Get AI Recommendations"
                    )}
                  </button>
                </div>
              ) : (
                <div>
                  <div className={`mb-6 p-4 rounded-xl ${
                    aiRecommendation.type === 'success' ? 'bg-green-50 text-green-800' :
                    aiRecommendation.type === 'error' ? 'bg-red-50 text-red-800' :
                    'bg-yellow-50 text-yellow-800'
                  }`}>
                    <p className="font-medium">{aiRecommendation.message}</p>
                  </div>

                  {aiRecommendation.type === 'success' && aiRecommendation.schemes && aiRecommendation.schemes.length > 0 ? (
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900">Recommended Schemes</h3>
                      {aiRecommendation.schemes.map((scheme) => (
                        <div key={scheme.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow">
                          <h4 className="font-semibold text-gray-900 mb-2">{scheme.name}</h4>
                          <p className="text-sm text-gray-600 mb-3">{scheme.description?.substring(0, 150)}...</p>
                          <div className="flex flex-wrap gap-2">
                            <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-medium">
                              {scheme.category}
                            </span>
                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                              {scheme.department}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : aiRecommendation.type === 'success' && (!aiRecommendation.schemes || aiRecommendation.schemes.length === 0) ? (
                    <p className="text-gray-600">No matching schemes found based on your profile. Try adjusting your criteria.</p>
                  ) : null}

                  <button
                    onClick={() => {
                      setAiRecommendation(null);
                      setAiFormValues({ name: "", age: "", area: "", income: "", occupation: "" });
                    }}
                    className="mt-6 w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300"
                  >
                    Search Again
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Home;