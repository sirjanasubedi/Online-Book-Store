import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import BookCard from '../pages/books/BookCard';

const SectionWrapper = ({ children }) => (
  <div className="bg-white border border-slate-100 rounded-3xl shadow-sm p-6 sm:p-8">
    {children}
  </div>
);

const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-6">
    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight font-secondary">{title}</h2>
    {subtitle && <p className="text-slate-550 text-sm font-medium mt-1">{subtitle}</p>}
  </div>
);

const UserRecommendations = () => {
  const { currentUser } = useAuth();
  const [recs, setRecs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const userId = currentUser?.id || currentUser?.uid;
    if (!userId) return;

    const fetchRecs = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get(`/api/users/${userId}/recommendations`);
        setRecs(res.data.recommendations || []);
      } catch (err) {
        console.error('Failed to fetch recommendations', err);
        setError('Failed to load recommendations');
      } finally {
        setLoading(false);
      }
    };

    fetchRecs();
  }, [currentUser]);

  if (!currentUser) return null;

  if (loading) {
    return (
      <div className="py-12 flex flex-col items-center justify-center text-slate-500 font-medium">
        <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin mb-3"></div>
        <p className="text-sm">Finding best books for you...</p>
      </div>
    );
  }

  if (error || !recs.length) return null;

  return (
    <SectionWrapper>
      <SectionTitle
        title="Recommended For You"
        subtitle="Tailored to your reading preferences and purchase history"
      />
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
          className="recommendations-swiper"
        >
          {recs.map((book) => (
            <SwiperSlide key={book._id}>
              <BookCard book={book} showActions={false} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </SectionWrapper>
  );
};

export default UserRecommendations;
