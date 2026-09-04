import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import SchemeCard from "./SchemeCard";
import { getSchemes } from "../api/schemesApi";

function FeaturedSchemes() {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        setLoading(true);
        const response = await getSchemes();
        // Show only 3 for featured section
        setSchemes(response.data.slice(0, 3));
        setError(null);
      } catch (err) {
        console.error("Error fetching schemes:", err);
        setError("Failed to load schemes");
        setSchemes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSchemes();
  }, []);

  return (
    <section className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="font-semibold uppercase tracking-widest text-red-600">
            Featured
          </span>

          <h2 className="mt-4 text-4xl font-bold text-gray-900">
            Trending Government Schemes
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-gray-600">
            Explore the most popular government schemes with eligibility,
            required documents, benefits, and official application links.
          </p>
        </motion.div>

        {loading ? (
          <div className="text-center text-gray-500">Loading schemes...</div>
        ) : error ? (
          <div className="text-center text-red-500">{error}</div>
        ) : schemes.length === 0 ? (
          <div className="text-center text-gray-500">No schemes available at the moment</div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {schemes.map((scheme) => (
              <SchemeCard key={scheme.id} scheme={scheme} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}

export default FeaturedSchemes;