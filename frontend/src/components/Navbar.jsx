import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";
import { jwtDecode } from "jwt-decode";

import { HiOutlineHeart, HiOutlineShoppingCart } from "react-icons/hi2";
import { IoSearchOutline } from "react-icons/io5";

const userNavigation = [
  { name: "My Profile", href: "/profile" },
  { name: "Dashboard", href: "/user-dashboard" },
];

const adminNavigation = [
  { name: "Dashboard", href: "/dashboard" },
];

const Navbar = () => {
  const [query, setQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [adminData, setAdminData] = useState(null);

  const { currentUser, logout } = useAuth();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const navigate = useNavigate();

  const getUserInitials = (full = "") => {
    if (!full) return "";
    const parts = full.trim().split(" ");
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (
      parts[0].charAt(0).toUpperCase() +
      parts[parts.length - 1].charAt(0).toUpperCase()
    );
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded?.role === "admin") {
          setAdminData(decoded);
        }
      } catch (err) {
        console.error("Invalid admin token");
        localStorage.removeItem("token");
      }
    }
  }, []);

  const handleLogout = async () => {
    if (adminData) {
      localStorage.removeItem("token");
      setAdminData(null);
      setIsDropdownOpen(false);
      navigate("/");
    } else {
      await logout();
      setIsDropdownOpen(false);
      navigate("/login");
    }
  };

  const handleSearch = () => {
    if (!query.trim()) return;
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    setQuery("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  // ✅ Admin is checked FIRST before currentUser
  const renderProfile = () => {
    if (adminData) {
      return {
        initials: getUserInitials(adminData.email),
        email: adminData.email,
        isAdmin: true,
      };
    }

    if (currentUser) {
      const name =
        currentUser.fullName ||
        currentUser.displayName ||
        currentUser.email;
      return {
        initials: getUserInitials(name),
        email: currentUser.email,
        isAdmin: false,
      };
    }

    return null;
  };

  const profile = renderProfile();
  const isAdmin = profile?.isAdmin;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-md border-b border-slate-100/80 shadow-sm transition-all duration-300">
      <nav className="mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 md:px-8 lg:px-10 max-w-screen-2xl">

        {/* LEFT SECTION */}
        <div className="flex flex-wrap items-center gap-4 md:gap-10 w-full md:w-auto">
          <Link to="/" className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 flex items-center gap-2 hover:opacity-90 transition">
            <span className="bg-indigo-600 text-white px-2.5 py-1 rounded-xl text-lg font-bold shadow-sm shadow-indigo-200">B</span>
            <span>Book<span className="text-indigo-600 font-extrabold">Mart</span></span>
          </Link>

          <div className="hidden md:flex flex-wrap items-center gap-6 font-semibold text-sm">
            <Link to="/" className="text-slate-600 hover:text-indigo-600 transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-indigo-600 hover:after:w-full after:transition-all after:duration-300">
              Home
            </Link>
            <Link to="/categories" className="text-slate-600 hover:text-indigo-600 transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-indigo-600 hover:after:w-full after:transition-all after:duration-300">
              Categories
            </Link>
            <Link to="/about" className="text-slate-600 hover:text-indigo-600 transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-indigo-600 hover:after:w-full after:transition-all after:duration-300">
              About Us
            </Link>
            <Link to="/contact" className="text-slate-600 hover:text-indigo-600 transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-indigo-600 hover:after:w-full after:transition-all after:duration-300">
              Contact Us
            </Link>
          </div>

          {/* SEARCH */}
          <div className="relative flex-1 min-w-[180px] sm:min-w-[240px] md:w-72">
            <IoSearchOutline
              onClick={handleSearch}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer w-4 h-4 hover:text-indigo-600 transition-colors"
            />
            <input
              type="text"
              placeholder="Search books..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              className="bg-slate-50/80 text-slate-900 placeholder:text-slate-400 w-full py-2 pl-10 pr-4 rounded-xl outline-none border border-slate-200/80 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100 transition-all duration-300 text-sm"
            />
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="relative flex flex-wrap items-center gap-3 sm:gap-4 md:gap-5 justify-end w-full md:w-auto">

          {/* PROFILE */}
          <div className="relative flex items-center gap-3">
            {profile ? (
              <>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center gap-2.5 group cursor-pointer"
                >
                  <div className="bg-indigo-600 text-white w-9 h-9 rounded-xl flex items-center justify-center font-bold shadow-sm shadow-indigo-150 group-hover:scale-105 transition-all duration-200">
                    {profile.initials}
                  </div>
                  <span className="hidden sm:inline-block text-xs font-semibold truncate max-w-[140px] text-slate-700 group-hover:text-indigo-650 transition-colors">
                    {profile.email}
                  </span>
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-12 w-52 bg-white border border-slate-100 text-slate-800 rounded-2xl shadow-xl shadow-slate-100/50 z-50 py-1.5 animate-in fade-in slide-in-from-top-3 duration-200">
                    <ul>
                      {(isAdmin ? adminNavigation : userNavigation).map((item) => (
                        <li key={item.name}>
                          <Link
                            to={item.href}
                            onClick={() => setIsDropdownOpen(false)}
                            className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-indigo-600 font-medium transition"
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                      <li className="border-t border-slate-50 my-1"></li>
                      <li>
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-sm text-red-650 hover:bg-red-50/50 font-semibold transition"
                        >
                          Logout
                        </button>
                      </li>
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-sm font-semibold text-slate-650 hover:text-indigo-650 transition">
                  Login
                </Link>
                <Link to="/register" className="bg-indigo-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-indigo-700 hover:shadow-md hover:shadow-indigo-100 active:scale-95 transition-all duration-200">
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* ICONS */}
          {!isAdmin && (
            <>
              <HiOutlineHeart className="w-5.5 h-5.5 text-slate-600 hover:text-rose-500 cursor-pointer transition-all duration-200 hover:scale-110" />

              <Link to="/cart" className="relative p-1.5 rounded-xl hover:bg-slate-50 transition-colors duration-200 group">
                <HiOutlineShoppingCart className="w-5.5 h-5.5 text-slate-600 group-hover:text-indigo-600 transition-all duration-200 group-hover:scale-110" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[10px] font-black rounded-full w-4.5 h-4.5 flex items-center justify-center border-2 border-white shadow-sm shadow-rose-200">
                    {cartItems.length}
                  </span>
                )}
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;