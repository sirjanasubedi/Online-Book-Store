import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import getBaseUrl from "../utils/baseURL";
import { jwtDecode } from "jwt-decode";

const AdminLogin = () => {
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        if (decoded?.role === "admin") {
          navigate("/dashboard");
        }
      } catch (err) {
        localStorage.removeItem("token");
      }
    }
  }, [navigate]);

  const onSubmit = async (data) => {
    setMessage("");
    setSuccess("");

    try {
      const res = await axios.post(
        `${getBaseUrl()}/api/auth/admin`,
        data,
        { headers: { "Content-Type": "application/json" } }
      );

      const auth = res.data;

      if (!auth.token) {
        setMessage("Invalid credentials.");
        return;
      }

      const decoded = jwtDecode(auth.token);

      if (decoded?.role !== "admin") {
        setMessage("Access denied. This page is for admins only.");
        return;
      }

      localStorage.setItem("token", auth.token);
      setSuccess("Login successful! Redirecting...");
      setMessage("");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);

    } catch (error) {
      setMessage("Invalid email or password.");
      setSuccess("");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 py-12">
      <div className="w-full max-w-md bg-slate-900/80 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-slate-800 shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300">
        <div className="w-12 h-12 bg-indigo-950 text-indigo-400 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-indigo-900/50">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>

        <h2 className="text-3xl font-extrabold text-white font-secondary text-center tracking-tight mb-1">
          Admin Portal
        </h2>
        <p className="text-slate-400 text-sm text-center mb-8 font-medium">
          Authorized personnel secure access
        </p>

        {message && (
          <div className="mb-6 flex items-center justify-center gap-2 p-4 text-xs font-semibold text-rose-200 bg-rose-950/40 border border-rose-900/50 rounded-2xl text-center">
            <span className="w-2 h-2 rounded-full bg-rose-500 mr-1 flex-shrink-0" />
            {message}
          </div>
        )}

        {success && (
          <div className="mb-6 flex items-center justify-center gap-2 p-4 text-xs font-semibold text-emerald-200 bg-emerald-950/40 border border-emerald-900/50 rounded-2xl text-center">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping mr-1" />
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Email Address</label>
            <input
              type="email"
              {...register("email", { required: true })}
              placeholder="admin@bookmart.com"
              className="w-full rounded-2xl border border-slate-800 bg-slate-950/50 px-5 py-3.5 text-sm text-white outline-none transition duration-200 focus:border-indigo-500 focus:bg-slate-950 focus:ring-4 focus:ring-indigo-950"
            />
            {errors.email && (
              <p className="text-rose-400 text-xs mt-1.5 ml-1">Email is required</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 ml-1">Password</label>
            <input
              type="password"
              {...register("password", { required: true })}
              placeholder="••••••••"
              className="w-full rounded-2xl border border-slate-800 bg-slate-950/50 px-5 py-3.5 text-sm text-white outline-none transition duration-200 focus:border-indigo-500 focus:bg-slate-950 focus:ring-4 focus:ring-indigo-950"
            />
            {errors.password && (
              <p className="text-rose-400 text-xs mt-1.5 ml-1">Password is required</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-secondary font-semibold py-3.5 px-6 rounded-2xl shadow-lg shadow-indigo-900/20 active:scale-98 transition duration-200 cursor-pointer text-sm tracking-wide mt-2"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;