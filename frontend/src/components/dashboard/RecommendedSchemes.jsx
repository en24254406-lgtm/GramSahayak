import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SchemeCard from "./SchemeCard";
import { getSchemes } from "../../api/schemesApi";

function RecommendedSchemes() {
  const navigate = useNavigate();
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        setLoading(true);
        const response = await getSchemes();
        // Limit to 4 schemes for recommended section
        setSchemes(response.data.slice(0, 4));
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

  const handleViewAll = () => {
    navigate("/schemes");
  };

  if (loading) {
    return (
      <section className="mt-12">
        <div className="text-center text-gray-500">Loading schemes...</div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="mt-12">
        <div className="text-center text-red-500">{error}</div>
      </section>
    );
  }

  return (
    <section className="mt-12">

      <div className="flex justify-between items-center mb-8">

        <div>

          <h2 className="text-3xl font-bold">
            Recommended Schemes
          </h2>

          <p className="text-gray-500 mt-2">
            Explore popular government schemes based on your interests.
          </p>

        </div>

        <button 
          onClick={handleViewAll}
          className="text-red-700 font-semibold hover:underline"
        >
          View All
        </button>

      </div>

      {schemes.length === 0 ? (
        <div className="text-center text-gray-500">No schemes available</div>
      ) : (
        <div className="grid lg:grid-cols-2 xl:grid-cols-2 gap-8">
          {schemes.map((scheme) => (
            <SchemeCard
              key={scheme.id}
              scheme={scheme}
            />
          ))}
        </div>
      )}

    </section>
  );
}

export default RecommendedSchemes;