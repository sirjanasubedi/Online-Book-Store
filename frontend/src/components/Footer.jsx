import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing to our reading sanctuary newsletter!");
  };

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-800/80 font-sans">
      <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 items-start mb-16 max-w-screen-2xl">
        
        {/* Brand & Newsletter Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
              <svg className="w-7 h-7 text-indigo-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
              Book<span className="text-indigo-500">Mart</span>
            </span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
            Your premium literary sanctuary. Curating the world's finest stories and educational assets to elevate your reading and shopping journey.
          </p>
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Subscribe to our sanctuary</h4>
            <p className="text-xs text-slate-500">Get early updates, reading picks, and exclusive promotions.</p>
            <form onSubmit={handleSubmit} className="flex max-w-xs rounded-2xl overflow-hidden border border-slate-800 bg-slate-950/40 focus-within:border-indigo-500/50 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all duration-300">
              <input 
                type="email" 
                required
                placeholder="Your email address" 
                className="w-full bg-transparent px-4 py-2.5 text-xs text-slate-200 focus:outline-none placeholder:text-slate-600" 
              />
              <button 
                type="submit" 
                className="bg-indigo-650 hover:bg-indigo-600 text-white px-4 transition-colors duration-200 text-xs font-semibold cursor-pointer active:scale-95"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Discover Column */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200 mb-5">Discover</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="/" className="hover:text-white transition duration-200 flex items-center gap-1.5 hover:translate-x-1 transform inline-block">
                Home <span className="text-[10px] text-indigo-400 font-bold px-1.5 py-0.5 bg-indigo-500/10 rounded tracking-wider">NEW</span>
              </a>
            </li>
            <li>
              <a href="/categories" className="hover:text-white transition duration-200 hover:translate-x-1 transform inline-block">
                Explore Collections
              </a>
            </li>
            <li>
              {/* Weekly Best Sellers removed per request */}
            </li>
            <li>
              <a href="/categories" className="hover:text-white transition duration-200 hover:translate-x-1 transform inline-block">
                New Releases
              </a>
            </li>
          </ul>
        </div>

        {/* Company Column */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200 mb-5">Sanctuary</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href="/about" className="hover:text-white transition duration-200 hover:translate-x-1 transform inline-block">
                Our Story & Philosophy
              </a>
            </li>
            <li>
              {/* Store Location removed per request */}
            </li>
            <li>
              <a href="/contact" className="hover:text-white transition duration-200 hover:translate-x-1 transform inline-block">
                Connect with Support
              </a>
            </li>
            <li>
              {/* Careers at BookMart removed per request */}
            </li>
          </ul>
        </div>

        {/* Socials & Support Column */}
        <div className="space-y-6">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-200 mb-4">Connect With Us</h3>
            <div className="flex items-center gap-3">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2.5 bg-slate-900 border border-slate-800 hover:border-indigo-500/50 hover:bg-indigo-600 hover:text-white rounded-xl transition-all duration-300 hover:scale-110 shadow-sm text-slate-400"
              >
                <FaFacebook size={18} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2.5 bg-slate-900 border border-slate-800 hover:border-indigo-500/50 hover:bg-sky-500 hover:text-white rounded-xl transition-all duration-300 hover:scale-110 shadow-sm text-slate-400"
              >
                <FaTwitter size={18} />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2.5 bg-slate-900 border border-slate-800 hover:border-indigo-500/50 hover:bg-gradient-to-tr hover:from-amber-500 hover:to-fuchsia-600 hover:text-white rounded-xl transition-all duration-300 hover:scale-110 shadow-sm text-slate-400"
              >
                <FaInstagram size={18} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2.5 bg-slate-900 border border-slate-800 hover:border-indigo-500/50 hover:bg-indigo-750 hover:text-white rounded-xl transition-all duration-300 hover:scale-110 shadow-sm text-slate-400"
              >
                {/* LinkedIn icon removed per request */}
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-2.5 bg-slate-900 border border-slate-800 hover:border-indigo-500/50 hover:bg-neutral-800 hover:text-white rounded-xl transition-all duration-300 hover:scale-110 shadow-sm text-slate-400"
              >
                {/* GitHub icon removed per request */}
              </a>
            </div>
          </div>
          <div className="space-y-2 pt-2 border-t border-slate-800/80">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Secure Checkout Partners</h4>
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[10px] text-slate-500">
              <span className="px-2 py-1 bg-slate-900 border border-slate-850 rounded-lg text-green-500 font-bold tracking-wider hover:border-green-500/30 transition duration-300">eSewa</span>
              {/* VISA and MASTERCARD removed per request */}
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Legal / Copyright Section */}
      <div className="container mx-auto px-4 lg:px-8 border-t border-slate-800/80 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 max-w-screen-2xl">
        <div>
          © {new Date().getFullYear()} BookMart. Handcrafted with passion for reading sanctuaries worldwide.
        </div>
        {/* Privacy Policy, Terms of Service, and Cookie Preferences removed per request */}
      </div>
    </footer>
  );
};

export default Footer;