import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  CalendarDays,
  ArrowRight,
  Heart,
  BadgeCheck,
  Building2,
} from "lucide-react";

function SchemeCard({ scheme }) {
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const savedSchemes = JSON.parse(localStorage.getItem("savedSchemes") || "[]");
    
    if (isSaved) {
      const updated = savedSchemes.filter((id) => id !== scheme.id);
      localStorage.setItem("savedSchemes", JSON.stringify(updated));
    } else {
      savedSchemes.push(scheme.id);
      localStorage.setItem("savedSchemes", JSON.stringify(savedSchemes));
    }
    
    setIsSaved(!isSaved);
  };

  useEffect(() => {
    const savedSchemes = JSON.parse(localStorage.getItem("savedSchemes") || "[]");
    setIsSaved(savedSchemes.includes(scheme.id));
  }, [scheme.id]);

  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-3xl bg-white border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300"
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={scheme.image_url || "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400"}
          alt={scheme.name}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
        />

        <span className="absolute top-4 left-4 rounded-full bg-red-600 px-4 py-1 text-xs font-semibold text-white">
          {scheme.category}
        </span>

        <button 
          onClick={handleSave}
          className="absolute right-4 top-4 rounded-full bg-white p-2 shadow-lg hover:bg-red-50"
        >
          <Heart 
            size={18} 
            className={isSaved ? "text-red-600 fill-red-600" : "text-red-600"} 
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-6">

        <h3 className="text-2xl font-bold text-gray-900">
          {scheme.name}
        </h3>

        <p className="mt-3 text-gray-600 leading-7 line-clamp-2">
          {scheme.description}
        </p>

        {/* Department */}
        <div className="mt-5 flex items-center gap-3 text-gray-700">
          <Building2 size={18} className="text-red-600" />
          <span>{scheme.department}</span>
        </div>

        {/* Last Date */}
        {scheme.deadline && (
          <div className="mt-3 flex items-center gap-3 text-gray-700">
            <CalendarDays size={18} className="text-red-600" />
            <span>Deadline: {scheme.deadline}</span>
          </div>
        )}

        {/* Status */}
        <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
          <BadgeCheck size={16} />
          {scheme.status}
        </div>

        {/* Button */}
        <Link
          to={`/scheme/${scheme.id}`}
          className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-700 to-orange-600 py-4 font-semibold text-white transition hover:opacity-90"
        >
          View Details
          <ArrowRight size={18} />
        </Link>

      </div>
    </motion.div>
  );
}

export default SchemeCard;
