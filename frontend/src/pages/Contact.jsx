import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";
import { useTranslation } from "react-i18next";

function Contact() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert(t("contact.success"));
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">{t("contact.title")}</h1>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t("contact.sendMessage")}</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">{t("contact.name")}</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">{t("contact.email")}</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">{t("contact.subject")}</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">{t("contact.message")}</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 h-32"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-red-700 text-white py-3 rounded-lg hover:bg-red-800 transition"
                >
                  {t("contact.send")}
                </button>
              </form>
            </div>

            <div className="bg-white rounded-2xl shadow p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{t("contact.contactInfo")}</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900">{t("contact.email")}</h3>
                  <p className="text-gray-600">lavelso.mh@indiapost.gov.in</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{t("contact.phone")}</h3>
                  <p className="text-gray-600">+91 8177899627</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{t("contact.address")}</h3>
                  <p className="text-gray-600">
                    Lavel Post Office<br />
                    Pincode-415708
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t">
                <h3 className="font-semibold text-gray-900 mb-4">{t("contact.officeHours")}</h3>
                <p className="text-gray-600">
                  Monday - Friday: 9:00 AM - 2:00 PM<br />
                  Saturday: 9:00 AM - 12:00 PM<br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Contact;
