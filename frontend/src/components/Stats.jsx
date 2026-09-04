import { motion } from "framer-motion";
import {
  Landmark,
  Users,
  FolderOpen,
  BadgeCheck,
} from "lucide-react";

function Stats() {
  const stats = [
    {
      icon: <Landmark size={34} />,
      number: "1000+",
      title: "Government Schemes",
      color: "bg-red-100 text-red-700",
    },
    {
      icon: <Users size={34} />,
      number: "50K+",
      title: "Registered Users",
      color: "bg-blue-100 text-blue-700",
    },
    {
      icon: <FolderOpen size={34} />,
      number: "50+",
      title: "Categories",
      color: "bg-green-100 text-green-700",
    },
    {
      icon: <BadgeCheck size={34} />,
      number: "99%",
      title: "Trusted Information",
      color: "bg-orange-100 text-orange-700",
    },
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl font-bold text-gray-900">
            Platform Statistics
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Helping citizens discover government schemes quickly with
            verified information, eligibility, and application links.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.15,
              }}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl p-8 transition-all"
            >

              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${item.color}`}
              >
                {item.icon}
              </div>

              <h3 className="text-4xl font-extrabold text-gray-900">
                {item.number}
              </h3>

              <p className="mt-3 text-gray-600 font-medium">
                {item.title}
              </p>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Stats;
