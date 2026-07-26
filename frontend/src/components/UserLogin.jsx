import React, { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import PasswordInput from "../pages/PasswordInput";

const getAuthErrorMessage = (error) => {
  if (!error) return "Please provide a valid email and password.";

  if (error.response?.data?.message) {
    return error.response.data.message;
  }

  const code = error?.code || "";

  switch (code) {
    case "auth/user-not-found":
      return "No account found with this email.";
    case "auth/wrong-password":
      return "Incorrect password. Please try again.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/user-disabled":
      return "This account has been disabled.";
    default:
      return error?.message || "Login failed. Please try again.";
  }
};

const UserLogin = () => {
  const [message, setMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const { loginUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    setMessage("");
    setSuccessMessage("");

    try {
      const response = await loginUser(data.email, data.password);

      if (response?.user?.role === "admin") {
        await logout();
        setMessage("Admins must use the Admin Login page.");
        setLoading(false);
        return;
      }

      setSuccessMessage("Login successful!");
      setTimeout(() => {
        navigate(from, { replace: true });
      }, 800);

    } catch (error) {
      setMessage(getAuthErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-indigo-50/40 via-white to-slate-100/60 px-4 py-12">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/50 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-300">
        <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-indigo-100">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>

        <h2 className="text-3xl font-extrabold text-slate-900 font-secondary text-center tracking-tight mb-1">
          User Login
        </h2>
        <p className="text-slate-500 text-sm text-center mb-8 font-medium">
          Welcome back! Access your reading dashboard
        </p>

        {successMessage && (
          <div className="mb-6 flex items-center justify-center gap-2 p-4 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-2xl text-center">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping mr-1" />
            {successMessage}
          </div>
        )}

        {message && (
          <div className="mb-6 flex items-center justify-center gap-2 p-4 text-xs font-semibold text-rose-800 bg-rose-50 border border-rose-100 rounded-2xl text-center">
            <span className="w-2 h-2 rounded-full bg-rose-500 mr-1 flex-shrink-0" />
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Email Address</label>
            <input
              {...register("email", { required: true })}
              type="email"
              placeholder="example@gmail.com"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-5 py-3.5 text-sm text-slate-900 outline-none transition duration-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 ml-1">Password</label>
            <PasswordInput
              register={register}
              name="password"
              placeholder="Password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-secondary font-semibold py-3.5 px-6 rounded-2xl shadow-lg shadow-indigo-100 active:scale-98 transition duration-200 disabled:opacity-50 cursor-pointer text-sm tracking-wide mt-2"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-8 font-medium">
          Don't have an account?{" "}
          <Link to="/register" className="text-indigo-600 font-bold hover:underline transition">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default UserLogin;