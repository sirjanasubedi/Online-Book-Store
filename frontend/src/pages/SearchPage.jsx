 
import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";
 
const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.trim() || "";
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
 
  useEffect(() => {
    if (!query) {
      setResults([]);
      setError("");
      setLoading(false);
      return;
    }
 
    const fetchResults = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await axios.get(
          `http://localhost:5000/api/books?search=${encodeURIComponent(query)}`
        );
        setResults(res.data.books || []);
      } catch (err) {
        const message =
          err.response?.data?.message ||
          err.message ||
          "Something went wrong. Please try again.";
        setError(message);
      } finally {
        setLoading(false);
      }
    };
 
    fetchResults();
  }, [query]);
 
  const getImageUrl = (coverImage) => {
    if (!coverImage) {
      return "https://via.placeholder.com/300x400?text=No+Cover";
    }
    if (coverImage.startsWith("http")) return coverImage;
    return `http://localhost:5000${coverImage}`;
  };
 
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="rounded-3xl border border-slate-100 bg-white px-6 py-5 shadow-sm shadow-slate-100/30 mb-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 font-secondary tracking-tight">
              Search Results
            </h2>
            <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-wider">
              {loading
                ? "Searching..."
                : query
                ? `Found ${results.length} match${results.length === 1 ? "" : "es"} for `
                : "Enter a search term to find books."}
              {query && <span className="text-indigo-600"> "{query}"</span>}
            </p>
          </div>
        </div>
      </div>
 
      {loading && (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
          <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-400 font-semibold text-sm">Searching our library...</p>
        </div>
      )}
 
      {error && (
        <div className="text-center py-20 bg-rose-50/50 rounded-3xl border border-rose-100 shadow-sm">
          <span className="text-4xl block mb-4">⚠️</span>
          <p className="text-rose-600 font-bold text-sm">{error}</p>
        </div>
      )}
 
      {!query && !loading && !error && (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm shadow-slate-50">
          <span className="text-4xl block mb-4">🔎</span>
          <p className="text-slate-400 font-semibold text-sm">
            Use the search bar to look for books by title, author, or category.
          </p>
        </div>
      )}
 
      {!loading && query && results.length === 0 && !error && (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm shadow-slate-50">
          <span className="text-4xl block mb-4">🔍</span>
          <p className="text-slate-400 font-semibold text-sm">
            No books matching "{query}" were found.
          </p>
        </div>
      )}
 
      {!loading && query && results.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {results.map((book) => (
            <Link
              to={`/books/${book._id}`}
              key={book._id}
              className="group relative bg-white/70 backdrop-blur-md rounded-3xl p-5 border border-slate-100 hover:border-indigo-100/80 shadow-md shadow-slate-100/20 hover:shadow-xl hover:shadow-indigo-100/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative overflow-hidden rounded-2xl bg-slate-50 aspect-[3/4] mb-4 shadow-inner">
                <img
                  src={getImageUrl(book.coverImage)}
                  alt={book.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-md border border-slate-100 text-xs font-extrabold text-indigo-600">
                  Rs. {book.price}
                </div>
              </div>
 
              <h3 className="font-bold text-slate-900 text-sm font-secondary line-clamp-1 mb-1 group-hover:text-indigo-600 transition-colors duration-200">
                {book.title}
              </h3>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider line-clamp-1 mb-2">
                {book.author}
              </p>
 
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100/80">
                <span className="text-xs font-extrabold text-indigo-600 flex items-center gap-1 group-hover:translate-x-1 transition-all duration-200">
                  View Details <span>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
 
export default SearchPage;
 