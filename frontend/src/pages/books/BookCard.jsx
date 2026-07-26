import React from "react";
import {
  FiShoppingCart,
  FiEye,
  FiStar,
} from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/features/cart/cartSlice";
import { getImgUrl } from "../../utils/getImgUrl";
import LikeButton from "../../components/LikeButton";
import { useAuth } from "../../context/AuthContext";

const BookCard = ({ book, showActions = true, imageFit = "cover" }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  if (!book) return null;

  const isAdmin = currentUser?.role === "admin";

  const handleAddToCart = (e) => {
    e.preventDefault();

    if (!currentUser) {
      navigate("/login");
      return;
    }

    dispatch(addToCart(book));
  };

  const isCompact = !showActions;

  return (
    <div
      onClick={isCompact ? () => navigate(`/books/${book._id}`) : undefined}
      className={`group overflow-hidden transition-all duration-350 h-full flex flex-col ${
        isCompact 
          ? "bg-white rounded-2xl border border-black/70 hover:border-black/85 shadow-sm hover:shadow-md cursor-pointer" 
          : "bg-white rounded-3xl border border-black/70 hover:border-black/85 shadow-sm hover:shadow-xl hover:-translate-y-1"
      }`}
    >
      {isCompact ? (
        <div className="overflow-hidden flex flex-col h-full justify-between">
          <div>
            <Link to={`/books/${book._id}`}>
              <div className="relative overflow-hidden aspect-[4/5] w-full bg-slate-50 flex items-center justify-center p-2 rounded-3xl">
                <img
                  src={getImgUrl(book.coverImage)}
                  alt={book.title}
                  className={`w-full h-full object-${imageFit} object-center group-hover:scale-105 transition-transform duration-500`}
                />
                <div className="absolute inset-0 bg-slate-900/5 group-hover:bg-slate-900/0 transition-colors duration-300 pointer-events-none" />
              </div>
            </Link>

            <div className="p-4 pb-2">
              <span className="inline-block text-[9px] uppercase tracking-[0.2em] bg-indigo-50 text-indigo-750 px-2 py-0.5 rounded font-bold mb-2">
                {book.category}
              </span>
              <Link to={`/books/${book._id}`} className="block text-sm font-bold text-slate-800 line-clamp-2 hover:text-indigo-650 transition-colors leading-snug">
                {book.title}
              </Link>
            </div>
          </div>

          <div className="p-4 pt-0 border-t border-slate-50/50 mt-auto flex items-baseline justify-between">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Price</span>
            <span className="text-sm font-black text-indigo-650">Rs. {book.price}</span>
          </div>
        </div>
      ) : (
        <div className="flex flex-col h-full">
          {/* IMAGE */}
          <div className="relative overflow-hidden bg-slate-50 aspect-[4/5] w-full flex items-center justify-center p-2 rounded-3xl">
            <Link to={`/books/${book._id}`} className="w-full h-full flex items-center justify-center">
              <img
                src={getImgUrl(book.coverImage)}
                alt={book.title}
                className={`w-full h-full object-${imageFit} object-center group-hover:scale-105 transition-transform duration-500`}
              />
            </Link>

            {/* Like Button */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-2 shadow-md border border-slate-100 hover:scale-110 active:scale-90 transition-all cursor-pointer z-10"
            >
              <LikeButton
                bookId={book._id}
                initialLikes={book.likes?.length || 0}
                initialLiked={false}
              />
            </div>
          </div>

          {/* CONTENT & ACTIONS WRAPPER */}
          <div className="p-5 flex flex-col justify-between flex-1 space-y-4">
            <div>
              <span className="inline-block text-[9px] uppercase tracking-[0.22em] bg-indigo-55/10 text-indigo-700 px-2.5 py-1 rounded-md font-bold mb-2.5">
                {book.category}
              </span>
              <Link to={`/books/${book._id}`}>
                <h3 className="text-base font-extrabold text-slate-900 hover:text-indigo-650 transition-colors line-clamp-2 font-secondary leading-snug">
                  {book.title}
                </h3>
              </Link>

              {/* RATING */}
              <div className="flex items-center gap-1 text-amber-500 mt-2">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} className="fill-current w-3.5 h-3.5" />
                ))}
                <span className="text-xs font-semibold text-slate-400 ml-1">(4.8)</span>
              </div>

              {/* DESCRIPTION */}
              <p className="text-xs text-slate-500 mt-3 leading-relaxed line-clamp-3">
                {book.description}
              </p>
            </div>

            <div>
              {/* PRICE */}
              <div className="flex items-baseline gap-2 mb-4 border-t border-slate-100 pt-3">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Price:</span>
                <span className="text-xl font-black text-slate-900">Rs. {book.price}</span>
              </div>

              {/* BUTTONS */}
              <div className="flex flex-col gap-2">
                <Link
                  to={`/books/${book._id}`}
                  className="bg-slate-50 hover:bg-slate-100 text-slate-700 py-2.5 rounded-xl text-center font-bold text-xs hover:text-indigo-600 transition flex items-center justify-center gap-2 w-full border border-slate-100 active:scale-97 cursor-pointer"
                >
                  <FiEye className="w-3.5 h-3.5" />
                  View Details
                </Link>

                {!isAdmin && (
                  currentUser ? (
                    <button
                      onClick={handleAddToCart}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-xl font-bold text-xs shadow-md shadow-indigo-100 hover:shadow-lg hover:shadow-indigo-200 active:scale-97 transition flex items-center justify-center gap-2 w-full cursor-pointer"
                    >
                      <FiShoppingCart className="w-3.5 h-3.5" />
                      Add to Cart
                    </button>
                  ) : (
                    <button
                      onClick={() => navigate("/login")}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-xl font-bold text-xs shadow-md shadow-indigo-100 hover:shadow-lg hover:shadow-indigo-200 active:scale-97 transition flex items-center justify-center gap-2 w-full cursor-pointer"
                    >
                      Login to Buy
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookCard;