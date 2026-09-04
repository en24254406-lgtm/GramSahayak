import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Search,
  FileText,
  BadgeCheck,
  FolderOpen,
  ExternalLink,
  CircleCheckBig,
} from "lucide-react";

function HowItWorks() {
  const { t } = useTranslation();
  
  const steps = [
    {
      icon: Search,
      title: t("howItWorks.step1.title"),
      description: t("howItWorks.step1.description"),
      color: "from-red-600 to-orange-500",
    },
    {
      icon: FileText,
      title: t("howItWorks.step2.title"),
      description: t("howItWorks.step2.description"),
      color: "from-blue-600 to-cyan-500",
    },
    {
      icon: BadgeCheck,
      title: t("howItWorks.step3.title"),
      description: t("howItWorks.step3.description"),
      color: "from-green-600 to-emerald-500",
    },
    {
      icon: FolderOpen,
      title: t("howItWorks.step4.title"),
      description: t("howItWorks.step4.description"),
      color: "from-purple-600 to-violet-500",
    },
    {
      icon: ExternalLink,
      title: t("howItWorks.step5.title"),
      description: t("howItWorks.step5.description"),
      color: "from-pink-600 to-rose-500",
    },
    {
      icon: CircleCheckBig,
      title: t("howItWorks.step6.title"),
      description: t("howItWorks.step6.description"),
      color: "from-yellow-500 to-orange-500",
    },
  ];

  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-red-600 uppercase tracking-[4px] font-semibold">
            {t("howItWorks.process")}
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-gray-900">
            {t("howItWorks.title")}
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-gray-600 text-lg leading-8">
            {t("howItWorks.subtitle")}
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">

          {/* Desktop Line */}
          <div className="hidden lg:block absolute left-0 right-0 top-16 h-1 bg-red-100"></div>

          <div className="grid gap-10 lg:grid-cols-6">

            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{
                    y: -10,
                  }}
                  className="relative text-center"
                >
                  {/* Circle */}
                  <div
                    className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r ${step.color} text-white shadow-xl relative z-10`}
                  >
                    <Icon size={34} />
                  </div>

                  {/* Step Number */}
                  <div className="absolute top-0 right-8 bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>

                  <h3 className="mt-8 text-xl font-bold text-gray-900">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-gray-600 leading-7">
                    {step.description}
                  </p>

                </motion.div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;