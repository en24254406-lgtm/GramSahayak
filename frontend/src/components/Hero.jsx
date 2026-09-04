import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import {
  Search,
  ArrowRight,
  ShieldCheck,
  FileText,
  Users,
  BadgeCheck,
} from "lucide-react";

function Hero() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  
  const tags = [
    "PM Kisan",
    "Scholarship",
    "Women",
    "Farmer",
    "Business",
    "Pension",
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/schemes?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleTagClick = (tag) => {
    navigate(`/schemes?search=${encodeURIComponent(tag)}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-red-700 via-red-600 to-orange-600 text-white">
      {/* Background Blobs */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-yellow-300/10 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28">

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >

            <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm">
              <BadgeCheck size={18} />
              Trusted Government Scheme Portal
            </span>

            <h1 className="mt-8 text-5xl md:text-6xl font-extrabold leading-tight">
              {t("hero.title")}
            </h1>

            <p className="mt-6 text-lg text-red-100 max-w-xl leading-8">
              {t("hero.subtitle")}
            </p>

            {/* Search */}
            <form onSubmit={handleSearch} className="mt-10 bg-white rounded-2xl shadow-2xl p-3 flex flex-col md:flex-row gap-3">

              <div className="flex items-center flex-1 px-4">
                <Search className="text-gray-500" size={22} />

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("hero.searchPlaceholder")}
                  className="w-full ml-3 outline-none text-gray-800"
                />
              </div>

              <button
                type="submit"
                className="bg-red-700 hover:bg-red-800 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                {t("hero.cta")}
              </button>

            </form>

            {/* Popular Searches */}
            <div className="mt-8 flex flex-wrap gap-3">

              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleTagClick(tag)}
                  className="bg-white/20 hover:bg-white/30 transition px-5 py-2 rounded-full text-sm"
                >
                  {tag}
                </button>
              ))}

            </div>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-5">

              <button
                onClick={() => navigate('/schemes')}
                className="bg-white text-red-700 px-8 py-4 rounded-xl font-semibold hover:scale-105 transition flex items-center gap-2"
              >
                {t("hero.cta")}
                <ArrowRight size={20} />
              </button>

              <button
                onClick={() => navigate('/about')}
                className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-red-700 transition"
              >
                Learn More
              </button>

            </div>

          </motion.div>

          {/* Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
              <img
                src="https://jupiter.money/content/images/2023/02/India-Post-office.jpg"
                alt="India Post Office"
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
