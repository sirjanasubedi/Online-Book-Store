import React from 'react';
import { useNavigate, Link, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { useGetOrderByEmailQuery } from '../../../redux/features/orders/ordersApi';

const UserDashboard = () => {
  const { currentUser, logout } = useAuth();
  const { data: orders = [], isLoading } = useGetOrderByEmailQuery(currentUser?.email);
  const navigate = useNavigate();
  const location = useLocation();

  if (isLoading) {
    return <div className="text-center p-8">Loading dashboard...</div>;
  }

  // Function to determine if a nav item is active
  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between bg-white p-6 rounded-2xl border border-gray-200/50 shadow-xs gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Welcome back, {currentUser?.fullName || currentUser?.email}
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Here is your store performance overview
            </p>
          </div>
          <div className="text-left md:text-right text-xs text-gray-400 bg-gray-50/80 px-4 py-2 rounded-xl border border-gray-200/40">
            <span className="font-semibold text-gray-600 block">{currentUser?.fullName}</span>
            <span className="block mt-0.5">{currentUser?.email}</span>
          </div>
        </div>

        {/* HORIZONTAL NAVIGATION BAR */}
        <div className="bg-white shadow-xs border border-gray-200/50 rounded-2xl p-3">
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <li>
              <Link 
                to="/user-dashboard" 
                className={`block text-center px-4 py-2.5 rounded-xl border text-sm transition-all duration-200 shadow-xs ${
                  isActive('/user-dashboard') 
                    ? 'bg-white border-blue-200 text-blue-600 font-bold shadow-xs' 
                    : 'bg-gray-50 border-gray-200/60 text-gray-600 hover:bg-white hover:text-blue-600 hover:border-blue-200 font-medium'
                }`}
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link 
                to="/user-dashboard/orders" 
                className={`block text-center px-4 py-2.5 rounded-xl border text-sm transition-all duration-200 shadow-xs ${
                  isActive('/user-dashboard/orders') 
                    ? 'bg-white border-blue-200 text-blue-600 font-bold shadow-xs' 
                    : 'bg-gray-50 border-gray-200/60 text-gray-600 hover:bg-white hover:text-blue-600 hover:border-blue-200 font-medium'
                }`}
              >
                My Orders
              </Link>
            </li>
            <li>
              <Link 
                to="/user-dashboard/payment-history" 
                className={`block text-center px-4 py-2.5 rounded-xl border text-sm transition-all duration-200 shadow-xs ${
                  isActive('/user-dashboard/payment-history') 
                    ? 'bg-white border-blue-200 text-blue-600 font-bold shadow-xs' 
                    : 'bg-gray-50 border-gray-200/60 text-gray-600 hover:bg-white hover:text-blue-600 hover:border-blue-200 font-medium'
                }`}
              >
                Payment History
              </Link>
            </li>
            <li>
              <button
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="w-full text-center px-4 py-2.5 rounded-xl border border-gray-200/60 bg-gray-50 text-sm text-gray-600 hover:bg-white hover:text-red-600 hover:border-red-200 transition-all duration-200 shadow-xs cursor-pointer font-medium"
              >
                Logout
              </button>
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="w-full">
          <Outlet /> {/* This will render the nested routes */}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;