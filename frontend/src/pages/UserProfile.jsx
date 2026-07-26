import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const UserProfile = () => {
  const { currentUser, updateUserProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  useEffect(() => {
    if (currentUser) {
      reset({
        fullName: currentUser.fullName || "",
        phone: currentUser.phone || "",
        address: currentUser.address || "",
      });
    }
  }, [currentUser, reset]);

  const getUserInitials = (user) => {
    if (!user?.fullName) return (user?.email?.[0] || "").toUpperCase();
    const parts = user.fullName.trim().split(" ");
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const onSubmit = async (data) => {
    setLoading(true);
    setError("");
    setSuccess("");
    
    try {
      await updateUserProfile(data);
      setSuccess("Profile updated successfully!");
      setTimeout(() => setSuccess(""), 3000);
      setIsEditing(false);
    } catch (err) {
      setError("Failed to update profile. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser) {
    navigate("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50/40 via-white to-slate-100/60 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white/80 backdrop-blur-md rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/50 overflow-hidden">
          
          {/* PROFILE TOP HEADER */}
          <div className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-100/60 px-6 py-10 text-center">
            <div className="mx-auto h-24 w-24 rounded-full bg-white border-2 border-indigo-100 shadow-lg shadow-indigo-100/50 flex items-center justify-center text-3xl font-extrabold text-indigo-600 mb-4 font-secondary">
              {getUserInitials(currentUser)}
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight font-secondary">
              {currentUser.fullName || currentUser.email}
            </h1>
            <p className="text-slate-400 text-xs mt-1.5 font-bold uppercase tracking-wider">{currentUser.email}</p>
          </div>

          <div className="px-6 sm:px-10 py-8">
            
            {/* ERROR ALERT */}
            {error && (
              <div className="mb-6 flex items-center gap-2 p-4 text-xs font-semibold text-rose-800 bg-rose-50 border border-rose-100 rounded-2xl">
                <span className="w-2 h-2 rounded-full bg-rose-500 mr-1 flex-shrink-0" />
                <p>{error}</p>
              </div>
            )}

            {/* SUCCESS ALERT */}
            {success && (
              <div className="mb-6 flex items-center gap-2 p-4 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-2xl">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping mr-1" />
                <p>{success}</p>
              </div>
            )}

            {isEditing ? (
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="space-y-6">
                  
                  {/* FULL NAME */}
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      {...register("fullName", { required: "Full name is required" })}
                      className="mt-1.5 block w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-rose-500 ml-1">{errors.fullName.message}</p>
                    )}
                  </div>

                  {/* PHONE NUMBER */}
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      {...register("phone", {
                        required: "Phone number is required",
                        pattern: {
                          value: /^[0-9]{10}$/,
                          message: "Please enter a 10-digit phone number"
                        }
                      })}
                      className="mt-1.5 block w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-rose-500 ml-1">{errors.phone.message}</p>
                    )}
                  </div>

                  {/* ADDRESS */}
                  <div>
                    <label htmlFor="address" className="block text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
                      Address
                    </label>
                    <textarea
                      id="address"
                      rows={3}
                      {...register("address", { required: "Address is required" })}
                      className="mt-1.5 block w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 outline-none transition duration-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100 resize-none"
                    />
                    {errors.address && (
                      <p className="mt-1.5 text-xs text-rose-500 ml-1">{errors.address.message}</p>
                    )}
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex justify-end space-x-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="inline-flex items-center px-6 py-3 border border-slate-200 text-sm font-semibold rounded-2xl text-slate-600 bg-white hover:bg-slate-50 active:scale-95 transition-all duration-200 cursor-pointer shadow-sm"
                      disabled={loading}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center px-6 py-3 text-sm font-semibold rounded-2xl shadow-lg shadow-indigo-100 text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition-all duration-200 cursor-pointer"
                      disabled={loading}
                    >
                      {loading ? "Saving..." : "Save Changes"}
                    </button>
                  </div>
                </div>
              </form>
            ) : (
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-bold text-slate-950 font-secondary ml-1">Profile Information</h3>
                  <div className="mt-4 border-t border-slate-100/80 pt-4">
                    <dl className="divide-y divide-slate-100/50">
                      <div className="py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-2 hover:bg-slate-50/40 rounded-2xl transition duration-150">
                        <dt className="text-xs font-bold text-slate-400 uppercase tracking-wider">Full name</dt>
                        <dd className="mt-1 text-sm font-semibold text-slate-800 sm:mt-0 sm:col-span-2">
                          {currentUser.fullName || "Not provided"}
                        </dd>
                      </div>
                      <div className="py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-2 hover:bg-slate-50/40 rounded-2xl transition duration-150">
                        <dt className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email address</dt>
                        <dd className="mt-1 text-sm font-semibold text-slate-800 sm:mt-0 sm:col-span-2">
                          {currentUser.email}
                        </dd>
                      </div>
                      <div className="py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-2 hover:bg-slate-50/40 rounded-2xl transition duration-150">
                        <dt className="text-xs font-bold text-slate-400 uppercase tracking-wider">Phone number</dt>
                        <dd className="mt-1 text-sm font-semibold text-slate-800 sm:mt-0 sm:col-span-2">
                          {currentUser.phone || "Not provided"}
                        </dd>
                      </div>
                      <div className="py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-2 hover:bg-slate-50/40 rounded-2xl transition duration-150">
                        <dt className="text-xs font-bold text-slate-400 uppercase tracking-wider">Address</dt>
                        <dd className="mt-1 text-sm font-semibold text-slate-800 sm:mt-0 sm:col-span-2">
                          {currentUser.address || "Not provided"}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    onClick={() => setIsEditing(true)}
                    className="inline-flex items-center px-6 py-3 text-sm font-semibold rounded-2xl shadow-lg shadow-indigo-100 text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition-all duration-200 cursor-pointer"
                  >
                    Edit Profile
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;