import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { registerUser } = useAuth();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      await registerUser(
        data.email, data.password,
        `${data.firstName} ${data.lastName}`,
        data.phone, data.address
      );
      navigate("/");
    } catch (error) {
      setMessage(error?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50/40 via-white to-slate-100/60 px-4 py-12">
      <div className="w-full max-w-4xl flex flex-col md:flex-row rounded-3xl overflow-hidden shadow-2xl shadow-slate-200 border border-slate-100 bg-white">

        {/* LEFT PANEL */}
        <div className="hidden md:flex w-5/12 bg-gradient-to-b from-slate-900 to-indigo-950 flex-col justify-between p-10 text-white">
          <div>
            <div className="w-12 h-12 bg-indigo-600/90 rounded-2xl flex items-center justify-center mb-6 shadow-md shadow-indigo-500/20 border border-indigo-500/30">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h1 className="text-3xl font-extrabold font-secondary tracking-tight mb-2">Book Mart</h1>
            <p className="text-white/60 text-sm leading-relaxed">Your curated library, delivered to your door.</p>
          </div>
          <div className="space-y-4 my-8">
            {["10,000+ premium curated books", "Lightning fast doorstep delivery", "Secured checkout", "Real-time order updates"].map((f) => (
              <div key={f} className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50 flex-shrink-0" />
                <span className="text-white/80 text-sm font-medium">{f}</span>
              </div>
            ))}
          </div>
          <p className="text-white/30 text-xs">© 2026 Book Mart. Crafted beautifully.</p>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex-1 bg-white p-8 sm:p-10 md:p-12">
          <h2 className="text-3xl font-extrabold text-slate-900 font-secondary tracking-tight mb-1">Create Account</h2>
          <p className="text-sm text-slate-500 mb-8 font-medium">Join our community of passionate readers today</p>

          <form onSubmit={handleSubmit(onSubmit)} autoComplete="off" noValidate>

            {/* HONEYPOT FIELDS - tricks browser into filling these instead */}
            <div style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }} aria-hidden="true">
              <input type="text" name="username" tabIndex={-1} />
              <input type="password" name="password" tabIndex={-1} />
              <input type="email" name="email" tabIndex={-1} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              {/* FIRST NAME */}
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">First Name</label>
                <input
                  {...register("firstName", { required: "Required" })}
                  type="text"
                  placeholder="First Name"
                  autoComplete="off"
                  data-form-type="other"
                  data-lpignore="true"
                  className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />
                {errors.firstName && <p className="text-rose-500 text-xs mt-1.5 ml-1">{errors.firstName.message}</p>}
              </div>

              {/* LAST NAME */}
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Last Name</label>
                <input
                  {...register("lastName", { required: "Required" })}
                  type="text"
                  placeholder="Last Name"
                  autoComplete="off"
                  data-form-type="other"
                  data-lpignore="true"
                  className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              {/* EMAIL */}
              <div className="sm:col-span-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email Address</label>
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: { value: /^[a-zA-Z0-9._%+-]+@gmail\.com$/, message: "Must be a @gmail.com address" }
                  })}
                  type="email"
                  placeholder="example@gmail.com"
                  autoComplete="off"
                  data-form-type="other"
                  data-lpignore="true"
                  className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />
                {errors.email && <p className="text-rose-500 text-xs mt-1.5 ml-1">{errors.email.message}</p>}
              </div>

              {/* PASSWORD */}
              <div className="sm:col-span-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Password</label>
                <div className="relative mt-1.5">
                  <input
                    {...register("password", {
                      required: "Password is required",
                      minLength: { value: 5, message: "Min. 5 characters" },
                      validate: (v) => /[0-9]/.test(v) || "Must contain a number"
                    })}
                    type={showPassword ? "text" : "password"}
                    placeholder="Min. 5 characters + 1 number"
                    autoComplete="new-password"
                    data-lpignore="true"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 pl-4 pr-16 py-3 text-sm text-slate-900 outline-none transition duration-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-indigo-600 font-bold transition-colors cursor-pointer"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                {errors.password && <p className="text-rose-500 text-xs mt-1.5 ml-1">{errors.password.message}</p>}
              </div>

              {/* PHONE */}
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Phone</label>
                <input
                  {...register("phone", {
                    required: "Required",
                    pattern: { value: /^[0-9]{10}$/, message: "Must be 10 digits" }
                  })}
                  type="tel"
                  placeholder="98XXXXXXXX"
                  autoComplete="off"
                  data-form-type="other"
                  data-lpignore="true"
                  className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />
                {errors.phone && <p className="text-rose-500 text-xs mt-1.5 ml-1">{errors.phone.message}</p>}
              </div>

              {/* CITY */}
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">City</label>
                <input
                  {...register("city", { required: "Required" })}
                  type="text"
                  placeholder="Bhairahawa"
                  autoComplete="off"
                  data-form-type="other"
                  data-lpignore="true"
                  className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              {/* ADDRESS */}
              <div className="sm:col-span-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Full Address</label>
                <textarea
                  {...register("address", { required: "Address is required" })}
                  rows={2}
                  placeholder="Devkota-Chowk, Bhairahawa, Nepal"
                  autoComplete="off"
                  data-form-type="other"
                  className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 resize-none"
                />
                {errors.address && <p className="text-rose-500 text-xs mt-1.5 ml-1">{errors.address.message}</p>}
              </div>

            </div>

            {message && (
              <div className="mt-4 flex items-center justify-center gap-2 p-4 text-xs font-semibold text-rose-800 bg-rose-50 border border-rose-100 rounded-2xl text-center">
                <span className="w-2 h-2 rounded-full bg-rose-500 mr-1 flex-shrink-0" />
                {message}
              </div>
            )}

            <button
              type="submit"
              className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3.5 rounded-2xl text-sm font-semibold shadow-lg shadow-indigo-100 active:scale-98 transition duration-200 cursor-pointer"
            >
              Create Account
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6 font-medium">
            Already have an account?{" "}
            <Link to="/login" className="text-indigo-600 font-bold hover:underline transition">Login</Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Register;