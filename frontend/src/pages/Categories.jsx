import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import BookCard from './books/BookCard';
import { useFetchAllBooksQuery } from '../redux/features/books/booksApi';
import axios from 'axios';
import getBaseUrl from '../utils/baseURL';

const Categories = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [categories, setCategories] = useState([]);
  const [showAll, setShowAll] = useState(searchParams.get('showAll') === 'true');
  const { data, isLoading, isError } = useFetchAllBooksQuery();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get(`${getBaseUrl()}/api/categories`);
        setCategories(["All", ...res.data.map((cat) => cat.name)]);
      } catch (err) {
        console.error("Failed to load categories", err);
        setCategories(["All"]);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const category = searchParams.get('category') || 'All';
    setSelectedCategory(category);
    setShowAll(searchParams.get('showAll') === 'true');
  }, [searchParams]);

  const filteredBooks =
    selectedCategory === 'All'
      ? data?.books || []
      : (data?.books || []).filter(
          (book) => book.category?.toLowerCase() === selectedCategory.toLowerCase()
        );

  const booksToShow = showAll ? filteredBooks : filteredBooks.slice(0, 4);

  if (isLoading) return <div className="text-center py-8">Loading...</div>;
  if (isError) return <div className="text-center py-8">Error loading books</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="space-y-8">
        
        {/* CATEGORIES SELECTION TRACK */}
        <div className="overflow-x-auto pb-4 scrollbar-none">
          <div className="inline-flex min-w-full rounded-3xl border border-slate-100 bg-white px-5 py-4 shadow-sm shadow-slate-100/30">
            <div className="inline-flex gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    const newParams = new URLSearchParams();
                    if (category !== 'All') newParams.set('category', category);
                    setSearchParams(newParams);
                  }}
                  className={`whitespace-nowrap rounded-2xl px-5 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-150 scale-103'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 hover:scale-102 border border-slate-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* BOOKS SECTION */}
        <div className="bg-white border border-slate-100 rounded-3xl shadow-sm p-6 sm:p-8">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900 font-secondary tracking-tight">{selectedCategory} Books</h2>
              <p className="text-slate-550 text-sm font-medium mt-1">
                {filteredBooks.length} book{filteredBooks.length === 1 ? '' : 's'} available
              </p>
            </div>
            {filteredBooks.length > 4 && (
              <button
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center justify-center rounded-2xl bg-indigo-50 text-indigo-755 px-6 py-2.5 text-sm font-bold shadow-sm transition hover:bg-indigo-100 active:scale-95 duration-200 cursor-pointer"
              >
                {showAll ? 'Show Less' : 'Show All'}
              </button>
            )}
          </div>

          {filteredBooks.length === 0 ? (
            <div className="text-center py-20 bg-slate-50/50 rounded-3xl border border-dashed border-slate-200">
              <span className="text-4xl block mb-4">📚</span>
              <p className="text-slate-400 font-semibold text-sm">No books found in the "{selectedCategory}" collection.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
              {booksToShow.map((book) => (
                <div key={book._id} className="group">
                  <BookCard book={book} showActions={false} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Categories;