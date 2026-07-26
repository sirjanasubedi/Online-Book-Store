import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TopSellers from "./TopSeller";
import PersonalizedRecommendations from "./PersonalizedRecommendations";
import UserRecommendations from "../../components/UserRecommendations";
import BANNER from "./Banner";
import { useFetchAllBooksQuery } from "../../redux/features/books/booksApi";
import { getUserPreferences } from "../../utils/userTracking";
import { useAuth } from "../../context/AuthContext";

const SectionWrapper = ({ children }) => (
  <div className="bg-white border border-slate-100 rounded-3xl shadow-sm p-6 sm:p-8">
    {children}
  </div>
);

const SectionTitle = ({ title, subtitle, buttonLink, buttonText }) => (
  <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
    <div>
      <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-secondary">{title}</h2>
      {subtitle && <p className="text-slate-550 text-sm font-medium mt-1">{subtitle}</p>}
    </div>
    {buttonLink && buttonText && (
      <Link
        to={buttonLink}
        className="inline-flex items-center justify-center rounded-2xl bg-indigo-50 text-indigo-750 px-6 py-2.5 text-sm font-bold shadow-sm transition hover:bg-indigo-100 active:scale-95 duration-200 cursor-pointer"
      >
        {buttonText}
      </Link>
    )}
  </div>
);

const SectionHeader = ({ title, subtitle, buttonLink, buttonText }) => (
  <div className="w-full flex flex-col gap-3 rounded-3xl border border-slate-100 bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between shadow-sm shadow-slate-100/30">
    <div>
      <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight font-secondary">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-500 text-sm font-medium mt-1 max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
    <Link
      to={buttonLink}
      className="inline-flex items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 px-6 py-2.5 text-sm font-bold shadow-sm transition hover:bg-indigo-100 active:scale-95 duration-200 cursor-pointer"
    >
      {buttonText}
    </Link>
  </div>
);

const Home = () => {
  const [userPreferences, setUserPreferences] = useState(null);
  const { data, isLoading, isError } = useFetchAllBooksQuery();
  const { currentUser } = useAuth();

  useEffect(() => {
    setUserPreferences(getUserPreferences());
  }, []);

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading books...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="h-screen flex items-center justify-center text-red-500">
        Failed to load data
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO SECTION */}
      <BANNER />

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">

        {/* TOP SELLERS */}
        <SectionWrapper>
          <SectionTitle
            title="Top Sellers"
            subtitle="Most popular books right now"
            buttonLink="/categories?showAll=true"
            buttonText="Show All"
          />
          <TopSellers hideHeader />
        </SectionWrapper>

        {/* PERSONALIZED RECOMMENDATIONS SECTION */}
        {currentUser ? (
          <UserRecommendations />
        ) : (
          userPreferences?.likedBooks?.length > 0 && (
            <SectionWrapper>
              <SectionTitle
                title="Because You Liked"
                subtitle="Personalized for your reading taste"
              />
              <PersonalizedRecommendations
                likedBooks={userPreferences.likedBooks}
                allBooks={data.books}
              />
            </SectionWrapper>
          )
        )}

      </div>
    </div>
  );
};

export default Home;
