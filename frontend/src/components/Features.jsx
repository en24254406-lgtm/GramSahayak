import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Search,
  ShieldCheck,
  Languages,
  FileCheck2,
  BellRing,
  Sparkles,
} from "lucide-react";

function Features() {
  const { t } = useTranslation();
  
  const features = [
    {
      icon: Search,
      title: t("features.smartSearch"),
      description: t("features.smartSearchDesc"),
      gradient: "from-red-500 to-orange-500",
    },
    {
      icon: ShieldCheck,
      title: t("features.verifiedInfo"),
      description: t("features.verifiedInfoDesc"),
      gradient: "from-green-500 to-emerald-500",
    },
    {
      icon: Languages,
      title: t("features.multilingual"),
      description: t("features.multilingualDesc"),
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: FileCheck2,
      title: t("features.eligibilityChecker"),
      description: t("features.eligibilityCheckerDesc"),
      gradient: "from-purple-500 to-violet-500",
    },
    {
      icon: BellRing,
      title: t("features.latestUpdates"),
      description: t("features.latestUpdatesDesc"),
      gradient: "from-pink-500 to-rose-500",
    },
    {
      icon: Sparkles,
      title: t("features.aiRecommendations"),
      description: t("features.aiRecommendationsDesc"),
      gradient: "from-yellow-500 to-orange-500",
    },
  ];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="font-semibold uppercase tracking-[4px] text-red-600">
            {t("features.whyChooseUs")}
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            {t("features.title")}
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-600">
            {t("features.subtitle")}
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-8 shadow-lg transition-all duration-300 hover:border-red-200 hover:shadow-2xl"
              >
                {/* Background Circle */}
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-red-50 transition-all duration-500 group-hover:scale-150"></div>

                {/* Icon */}
                <div
                  className={`relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${feature.gradient} text-white shadow-lg`}
                >
                  <Icon size={30} />
                </div>

                {/* Title */}
                <h3 className="relative mt-8 text-2xl font-bold text-gray-900">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="relative mt-4 leading-8 text-gray-600">
                  {feature.description}
                </p>

                {/* Button */}
                <button className="relative mt-8 font-semibold text-red-600 transition group-hover:translate-x-2">
                  {t("features.learnMore")} →
                </button>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Features;