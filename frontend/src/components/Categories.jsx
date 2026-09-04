import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  GraduationCap,
  Tractor,
  HeartPulse,
  Building2,
  Home,
  Briefcase,
  Landmark,
  Baby,
} from "lucide-react";

function Categories() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  const categories = [
    {
      title: t("categories.education"),
      subtitle: t("categories.educationDesc"),
      icon: GraduationCap,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: t("categories.farmer"),
      subtitle: t("categories.farmerDesc"),
      icon: Tractor,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: t("categories.health"),
      subtitle: t("categories.healthDesc"),
      icon: HeartPulse,
      color: "from-red-500 to-pink-500",
    },
    {
      title: t("categories.business"),
      subtitle: t("categories.businessDesc"),
      icon: Briefcase,
      color: "from-orange-500 to-amber-500",
    },
    {
      title: t("categories.housing"),
      subtitle: t("categories.housingDesc"),
      icon: Home,
      color: "from-indigo-500 to-blue-500",
    },
    {
      title: t("categories.women"),
      subtitle: t("categories.womenDesc"),
      icon: Baby,
      color: "from-pink-500 to-rose-500",
    },
    {
      title: t("categories.government"),
      subtitle: t("categories.governmentDesc"),
      icon: Landmark,
      color: "from-red-600 to-orange-500",
    },
    {
      title: t("categories.employment"),
      subtitle: t("categories.employmentDesc"),
      icon: Building2,
      color: "from-violet-500 to-purple-500",
    },
  ];

  const handleCategoryClick = (category) => {
    navigate(`/schemes?category=${category.title}`);
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-red-600 font-semibold uppercase tracking-wider">
            {t("categories.title")}
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold mt-4 text-gray-900">
            {t("categories.subtitle")}
          </h2>

          <p className="text-gray-600 mt-5 max-w-3xl mx-auto leading-8">
            {t("categories.description")}
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                onClick={() => handleCategoryClick(category)}
                className="group bg-white rounded-3xl border border-gray-200 hover:border-red-300 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden"
              >
                {/* Top Gradient */}
                <div
                  className={`h-2 bg-gradient-to-r ${category.color}`}
                ></div>

                <div className="p-8">

                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${category.color}
                    flex items-center justify-center text-white shadow-lg
                    group-hover:rotate-6 transition`}
                  >
                    <Icon size={32} />
                  </div>

                  <h3 className="text-2xl font-bold mt-6 text-gray-900">
                    {category.title}
                  </h3>

                  <p className="mt-3 text-gray-600 leading-7">
                    {category.subtitle}
                  </p>

                  <button
                    className="mt-6 text-red-600 font-semibold group-hover:translate-x-2 transition"
                  >
                    Explore →
                  </button>

                </div>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Categories;
