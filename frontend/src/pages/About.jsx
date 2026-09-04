import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useTranslation } from "react-i18next";

function About() {
  const { t } = useTranslation();
  
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">{t("about.title")}</h1>
          
          <div className="bg-white rounded-2xl shadow p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t("about.mission")}</h2>
            <p className="text-gray-600 leading-7">
              {t("about.missionText")}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t("about.whatWeDo")}</h2>
            <ul className="text-gray-600 leading-7 space-y-2">
              <li>• Aggregate information about government schemes from various departments</li>
              <li>• Provide detailed eligibility criteria and application processes</li>
              <li>• Help users find schemes relevant to their needs</li>
              <li>• Simplify the application process with step-by-step guidance</li>
              <li>• Keep users updated with new schemes and deadlines</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t("about.vision")}</h2>
            <p className="text-gray-600 leading-7">
              {t("about.visionText")}
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default About;
