import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getImgUrl } from "../../utils/getImgUrl";
import BookCard from "./BookCard";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/features/cart/cartSlice";
import { useFetchAllBooksQuery } from "../../redux/features/books/booksApi";
import { useAuth } from "../../context/AuthContext";
import { FiShoppingCart, FiHeart, FiTag, FiArrowLeft } from "react-icons/fi";

const SingleBook = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const { data, isLoading, isError } = useFetchAllBooksQuery();
  const book = data?.books?.find((b) => b._id === id);

  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    if (book?.likes) {
      setLikesCount(book.likes.length);
    }
  }, [book]);

  const isAdmin = currentUser?.role === "admin";

  const handleLike = () => {
    setLiked(!liked);
    setLikesCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  const handleAddToCart = () => {
    dispatch(addToCart(book));
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500 font-medium">Loading book details...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 text-lg font-semibold">Failed to load book.</p>
          <button
            onClick={() => navigate(-1)}
            className="mt-4 text-indigo-600 hover:underline"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Book Not Found</h2>
          <p className="text-gray-500 mb-4">This book may have been removed or is unavailable.</p>
          <button
            onClick={() => navigate("/")}
            className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const similarBooks = (data?.books || [])
    .filter((b) => b.category === book.category && b._id !== book._id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-50/50 py-6 md:py-10">
      <div className="max-w-7xl mx-auto px-4">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="group inline-flex items-center gap-2 text-indigo-650 hover:text-indigo-800 font-bold mb-6 transition duration-200 text-sm cursor-pointer"
        >
          <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to products</span>
        </button>

        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/30 overflow-hidden">
          <div className="grid md:grid-cols-2 gap-6 md:gap-10 p-5 sm:p-8 md:p-10 items-start">

            {/* LEFT - Book Cover */}
            <div className="relative bg-slate-50/60 rounded-2xl flex items-center justify-center p-4 sm:p-6 border border-slate-100/80 aspect-[4/5] max-h-[300px] sm:max-h-[380px] md:max-h-none md:aspect-auto shadow-inner overflow-hidden">
              <img
                src={getImgUrl(book.coverImage)}
                alt={book.title}
                className="max-w-[260px] sm:max-w-[320px] max-h-full rounded-xl shadow-xl shadow-slate-200/80 object-contain hover:scale-102 transition-all duration-500"
              />
            </div>

            {/* RIGHT - Book Details */}
            <div className="flex flex-col justify-between h-full py-1">
              <div>

                {/* Category */}
                <div className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-750 px-3 py-1 rounded-lg text-xs font-bold tracking-wider uppercase mb-3.5">
                  <FiTag className="w-3.5 h-3.5" />
                  <span>{book.category}</span>
                </div>

                {/* Title */}
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-tight tracking-tight font-secondary mb-3">
                  {book.title}
                </h1>

                {/* Divider */}
                <hr className="border-slate-100 mb-4" />

                {/* Description */}
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5 font-medium">
                  {book.description}
                </p>

              </div>

              {/* BOTTOM ACTIONS */}
              <div>

                {/* Price */}
                <div className="flex flex-col gap-0.5 mb-4 border-t border-slate-100 pt-4">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Purchase Price</span>
                  <span className="text-2xl sm:text-3xl font-black text-slate-900">
                    Rs. {book.price?.toFixed(2)}
                  </span>
                </div>

                {/* Like Button */}
                <button
                  onClick={handleLike}
                  className={`flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-xl border cursor-pointer transition-all duration-200 active:scale-95 mb-3 ${
                    liked
                      ? "bg-rose-50 border-rose-250 text-rose-500 shadow-sm"
                      : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-rose-50 hover:border-rose-250 hover:text-rose-500"
                  }`}
                >
                  <FiHeart className={liked ? "fill-current w-3.5 h-3.5" : "w-3.5 h-3.5"} />
                  <span>{likesCount} {likesCount === 1 ? "Like" : "Likes"}</span>
                </button>

                {/* Admin Notice */}
                {isAdmin && (
                  <div className="flex items-center gap-3 bg-amber-50/70 border border-amber-200/50 text-amber-805 px-4 py-3 rounded-2xl text-xs font-medium mb-4">
                    <span className="text-lg">👑</span>
                    <div>
                      <p className="font-bold">Admin View</p>
                      <p className="text-[11px] text-amber-600 font-semibold mt-0.5">
                        Cart purchases are disabled in administrator mode.
                      </p>
                    </div>
                  </div>
                )}

                {/* Normal User - Add to Cart */}
                {!isAdmin && currentUser && (
                  <button
                    onClick={handleAddToCart}
                    className={`w-full flex items-center justify-center gap-2.5 py-3.5 rounded-2xl font-bold text-sm text-white shadow-md transition-all duration-300 active:scale-97 cursor-pointer mb-2 ${
                      addedToCart
                        ? "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-100"
                        : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-150"
                    }`}
                  >
                    <FiShoppingCart size={18} />
                    <span>{addedToCart ? "Added to Cart ✓" : "Add to Cart"}</span>
                  </button>
                )}

                {/* Guest - Login to Buy */}
                {!isAdmin && !currentUser && (
                  <button
                    onClick={() => navigate("/login")}
                    className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-2xl font-bold text-sm text-white bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg shadow-md shadow-indigo-150 active:scale-97 transition duration-300 cursor-pointer"
                  >
                    <FiShoppingCart size={18} />
                    <span>Login to Buy</span>
                  </button>
                )}

              </div>
            </div>
          </div>

        </div>
      </div>

      {/* SIMILAR BOOKS */}
      <div className="max-w-7xl mx-auto px-4 mt-12 mb-16">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/30 p-6 sm:p-8">
          <h2 className="text-2xl font-black text-slate-900 mb-6 tracking-tight font-secondary border-b border-slate-50 pb-4">
            Similar Books
          </h2>
          {similarBooks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
              {similarBooks.map((similarBook) => (
                <BookCard
                  key={similarBook._id}
                  book={similarBook}
                  showActions={false}
                  imageFit="contain"
                />
              ))}
            </div>
          ) : (
            <p className="text-slate-500 font-medium text-sm">No similar books found in this category.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SingleBook;