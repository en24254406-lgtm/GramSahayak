import { useState } from "react";
import { Search } from "lucide-react";
import { searchSchemes } from "../api/schemesApi";

function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 2) {
      try {
        const response = await searchSchemes(value);
        setResults(response.data);
        setShowResults(true);
      } catch (err) {
        console.error("Search failed:", err);
      }
    } else {
      setResults([]);
      setShowResults(false);
    }
  };

  return (
    <div className="relative">
      <div className="flex items-center border rounded-xl px-4">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          value={query}
          onChange={handleSearch}
          placeholder="Search schemes..."
          className="p-3 outline-none w-full"
        />
      </div>
      {showResults && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 bg-white border rounded-lg mt-2 shadow-lg z-10 max-h-96 overflow-y-auto">
          {results.map((scheme) => (
            <div
              key={scheme.id}
              className="p-3 hover:bg-gray-100 cursor-pointer border-b"
            >
              <h4 className="font-medium">{scheme.name}</h4>
              <p className="text-sm text-gray-500">{scheme.department}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
