import { CalendarDays, Bell } from "lucide-react";

function UpdateCard({ update }) {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-xl transition p-6 border-l-4 border-red-600">

      <div className="flex justify-between items-start">

        <div>

          <span className="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full">
            {update.type}
          </span>

          <h3 className="text-xl font-bold mt-3">
            {update.title}
          </h3>

        </div>

        <Bell className="text-red-600" />
      </div>

      <p className="text-gray-600 mt-4">
        {update.description}
      </p>

      <div className="flex justify-between mt-6">

        <div className="flex items-center gap-2 text-gray-500">

          <CalendarDays size={18} />

          {update.date}

        </div>

        <span className="font-semibold text-red-700">
          {update.department}
        </span>

      </div>

    </div>
  );
}

export default UpdateCard;