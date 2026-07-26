import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { getImgUrl } from "../../utils/getImgUrl";

// ─── Sub-components ──────────────────────────────────────────────────────────

const BackgroundBlurs = () => (
  <>
    <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-indigo-200/20 blur-[120px] rounded-full pointer-events-none -mr-32 -mt-32" />
    <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-purple-200/15 blur-[100px] rounded-full pointer-events-none -ml-32 -mb-32" />
  </>
);

const StatItem = ({ value, label }) => (
  <div className="text-center sm:text-left">
    <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">{value}</h3>
    <p className="mt-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</p>
  </div>
);

const BannerStats = () => {
  const stats = [
    { value: "10K+", label: "Books Available" },
    { value: "5K+",  label: "Happy Readers"   },
    { value: "4.9★", label: "User Rating"      },
  ];

  return (
    <div className="grid grid-cols-3 gap-6 sm:gap-10 mt-12 border-t border-slate-150 pt-8 max-w-md mx-auto sm:mx-0">
      {stats.map((stat) => (
        <StatItem key={stat.label} {...stat} />
      ))}
    </div>
  );
};

const BannerActions = () => (
  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-10">
    <Link
      to="/categories"
      className="group inline-flex items-center gap-2.5 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-indigo-150 hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-250 active:scale-95 transition-all duration-300 text-sm tracking-wide"
    >
      Explore Books
      <FiArrowRight className="transition group-hover:translate-x-1 w-4 h-4" />
    </Link>

    <Link
      to="/about"
      className="px-8 py-4 rounded-2xl border border-slate-200 bg-white/80 backdrop-blur-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-350 active:scale-95 transition duration-300 shadow-sm text-sm"
    >
      Learn More
    </Link>
  </div>
);

const BannerContent = () => (
  <div className="text-center sm:text-left space-y-6">
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold tracking-wider uppercase">
      ✨ Elevate your reading experience
    </span>
    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight text-slate-900 tracking-tight font-secondary">
      Discover Your
      <span className="block text-black mt-1.5 pb-1">Next Read</span>
    </h1>

    <p className="max-w-lg text-base sm:text-lg leading-relaxed text-slate-650 font-medium">
      Explore bestselling novels, academic textbooks, and inspiring self-growth books from
      our boutique sanctuary designed for the modern intellectual.
    </p>

    <BannerActions />
    <BannerStats />
  </div>
);

// ─── Book Card ────────────────────────────────────────────────────────────────
const BookCard = ({ src, alt = "", rotate = "0", featured = false }) => (
  <div
    className={`
      rounded-3xl bg-white p-3 shadow-xl transition-all duration-500 hover:scale-105 hover:rotate-0
      border-4 border-black
      ${featured ? "scale-105 shadow-2xl z-10 shadow-indigo-150/40" : "opacity-95 hover:opacity-100 shadow-slate-200/60"}
    `}
    style={{ transform: `rotate(${rotate})` }}
  >
    <img
      src={getImgUrl(src)}
      alt={alt}
      className="w-[140px] h-[200px] sm:w-[170px] sm:h-[240px] lg:w-[195px] lg:h-[275px] rounded-2xl object-contain shadow-inner"
    />
  </div>
);

// ─── Three-Book Stack ─────────────────────────────────────────────────────────
const BannerImage = () => (
  <div className="flex items-end justify-center gap-3 sm:gap-4 lg:gap-6 mt-10 lg:mt-0">
    <BookCard rotate="-6deg" src="book-1.png" alt="Book one cover" />
    <BookCard rotate="0deg"  src="book-5.png" alt="Featured book cover" featured />
    <BookCard rotate="6deg"  src="book-3.png" alt="Book three cover" />
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────
function Banner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50/70 to-white/30 border-b border-slate-100/50">
      <BackgroundBlurs />

      <div className="container relative z-10 mx-auto px-6 py-14 sm:py-18 lg:py-24 max-w-screen-2xl">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <BannerContent />
          <BannerImage />
        </div>
      </div>
    </section>
  );
}

export default Banner;