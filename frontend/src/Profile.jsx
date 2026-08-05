import React, { useEffect, useState } from "react";
import axios from "axios";

const Profile = () => {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("access");

      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/profile/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setProfileData(res.data);
        console.log(res.data)
      } catch (err) {
        console.error("Error fetching profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
        <div className="text-center py-20 backdrop-blur-md bg-white/[0.01] border border-white/5 rounded-3xl p-8 max-w-sm w-full">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <svg
              className="w-6 h-6 text-emerald-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
          <p className="text-slate-400 text-sm font-medium animate-pulse">
            Loading author profile...
          </p>
        </div>
      </div>
    );
  }

  // Author Display Name & Initial Generation
  const fullName = profileData.user?.first_name
    ? `${profileData.user.first_name} ${profileData.user.last_name}`
    : profileData?.username || "Author Name";

  const initials = fullName
    ? fullName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .substring(0, 2)
        .toUpperCase()
    : "BW";

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 py-12 px-4 md:px-8 overflow-hidden">
      {/* Dynamic Radial Ambient Lights matching BlogDetail */}
      <div className="absolute top-1/4 left-1/4 w-[550px] h-[550px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[550px] h-[550px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Profile Container */}
      <div className="max-w-3xl mx-auto relative z-10 space-y-8">
        
        {/* Profile Card Header */}
        <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            
            {/* Avatar Badge */}
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-slate-950 font-extrabold text-2xl shadow-xl shrink-0">
              {initials}
            </div>

            {/* Profile Info */}
            <div className="text-center sm:text-left space-y-2 flex-1">
              <span className="text-xs font-bold text-teal-400/90 font-mono uppercase tracking-wider block">
                Publisher Profile
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                {fullName}
              </h1>
              <p className="text-slate-400 text-sm font-mono">
                {profileData.user?.email || "author@blogwriter.com"}
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Verified Contributor
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* User Stats Overview Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 rounded-2xl p-6 text-center">
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">
              Articles Published
            </p>
            <p className="text-3xl font-extrabold text-white">
              {profileData?.count || 0}
            </p>
          </div>

          <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 rounded-2xl p-6 text-center">
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">
              Account Status
            </p>
            <p className="text-lg font-bold text-emerald-400">Active</p>
          </div>

          <div className="col-span-2 md:col-span-1 backdrop-blur-md bg-white/[0.02] border border-white/5 rounded-2xl p-6 text-center">
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">
              Role
            </p>
            <p className="text-lg font-bold text-teal-300">BlogWriter Author</p>
          </div>
        </div>

        {/* Account Details Panel */}
        <div className="backdrop-blur-md bg-white/[0.02] border border-white/5 rounded-3xl p-8 space-y-6">
          <h2 className="text-xl font-bold text-white border-b border-white/5 pb-4">
            Account Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">
                Username
              </p>
              <p className="text-slate-200 font-mono font-medium">
                @{profileData.user?.username || "username"}
              </p>
            </div>

            <div>
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">
                Email Address
              </p>
              <p className="text-slate-200 font-mono font-medium">
                {profileData.user?.email || "Not specified"}
              </p>
            </div>

            <div>
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">
                First Name
              </p>
              <p className="text-slate-200 font-medium">
                {profileData.user?.first_name || "—"}
              </p>
            </div>

            <div>
              <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mb-1">
                Last Name
              </p>
              <p className="text-slate-200 font-medium">
                {profileData.user?.last_name || "—"}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;