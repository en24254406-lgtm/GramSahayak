import { Heart, Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function SchemeCard({ scheme }) {
  const { i18n } = useTranslation();
  const getText = (eng, mr) => (i18n.language === "mr" && mr ? mr : eng);

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl transition duration-300">

      <img
        src={scheme.image_url || "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=900"}
        alt={scheme.name}
        className="h-48 w-full object-cover"
      />

      <div className="p-6">

        <div className="flex justify-between items-start">

          <div>

            <span className="text-sm bg-red-100 text-red-700 px-3 py-1 rounded-full">
              {getText(scheme.department, scheme.department_mr)}
            </span>

            <h2 className="text-xl font-bold mt-4">
              {getText(scheme.name, scheme.name_mr)}
            </h2>

          </div>

          <button className="text-red-600 hover:text-red-700">
            <Heart />
          </button>

        </div>

        <div className="mt-6 space-y-3">

          <p className="text-gray-600 text-sm line-clamp-2">
            {getText(scheme.description, scheme.description_mr)}
          </p>

          <p>
            <span className="font-semibold">
              Category :
            </span>{" "}
            {scheme.category}
          </p>

          <p>
            <span className="font-semibold">
              Eligibility :
            </span>{" "}
            {scheme.eligibility.substring(0, 50)}...
          </p>

          <div className="flex items-center gap-2 text-gray-600">

            <Calendar size={18} />

            Last Date : {scheme.deadline || "Not specified"}

          </div>

        </div>

        <div className="mt-6 flex gap-3">

          <Link
            to={`/scheme/${scheme.id}`}
            className="flex-1 border border-red-600 text-red-700 rounded-xl py-3 text-center hover:bg-red-50"
          >
            View Details
          </Link>

          <a
            href={scheme.application_link || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-linear-to-r from-red-700 to-orange-600 text-white rounded-xl py-3 flex justify-center items-center gap-2 hover:opacity-90"
          >
            Apply
            <ArrowRight size={18} />
          </a>

        </div>

      </div>

    </div>
  );
}

export default SchemeCard;