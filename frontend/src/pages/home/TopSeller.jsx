import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import BookCard from "../books/BookCard";
import { useFetchAllBooksQuery } from "../../redux/features/books/booksApi";

const TopSellers = ({ hideHeader = false }) => {
  const { data, isLoading, isError } = useFetchAllBooksQuery();

  const books = Array.isArray(data?.books) ? data.books : [];
  const filteredBooks = books;

  if (isLoading) {
    return (
      <div className="py-12 flex flex-col items-center justify-center text-slate-500 font-medium">
        <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mb-3"></div>
        <p className="text-sm">Loading books…</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-8 text-center text-rose-500 font-semibold">
        Unable to load books. Please try again.
      </div>
    );
  }

  return (
    <section className="relative">
      {!hideHeader && (
        <div className="flex justify-end -mt-2 mb-4 px-2 sm:px-0">
          <Link
            to="/categories?showAll=true"
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-slate-100 text-slate-900 font-semibold hover:bg-slate-200 transition"
          >
            Show All
          </Link>
        </div>
      )}

      {filteredBooks.length === 0 ? (
        <div className="py-12 text-center text-slate-450 font-medium">
          📚 No books found
        </div>
      ) : (
        <div className="py-2">
          <Swiper
            slidesPerView={1}
            spaceBetween={16}
            navigation
            modules={[Navigation]}
            breakpoints={{
              640: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 }
            }}
            className="top-sellers-swiper"
          >
            {filteredBooks.map((book) => (
              <SwiperSlide key={book._id}>
                <BookCard book={book} showActions={false} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </section>
  );
};

export default TopSellers;