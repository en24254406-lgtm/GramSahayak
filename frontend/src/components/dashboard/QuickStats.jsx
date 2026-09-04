import {
  FileText,
  Bookmark,
  Bell,
  Clock,
} from "lucide-react";

const stats = [
  {
    title: "Available Schemes",
    value: "350+",
    icon: FileText,
  },
  {
    title: "Saved Schemes",
    value: "12",
    icon: Bookmark,
  },
  {
    title: "Notifications",
    value: "4",
    icon: Bell,
  },
  {
    title: "Deadlines",
    value: "3",
    icon: Clock,
  },
];

function QuickStats() {
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

      {stats.map((item) => {

        const Icon = item.icon;

        return (

          <div
            key={item.title}
            className="bg-white rounded-2xl p-6 shadow hover:-translate-y-1 transition"
          >

            <Icon className="text-red-700 mb-4" size={34} />

            <h3 className="text-gray-500">
              {item.title}
            </h3>

            <h1 className="text-3xl font-bold mt-2">
              {item.value}
            </h1>

          </div>

        );

      })}

    </div>
  );
}

export default QuickStats;