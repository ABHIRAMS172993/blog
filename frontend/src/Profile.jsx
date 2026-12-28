import React, { useEffect, useState } from "react";
import axios from "axios";
import { User } from "lucide-react";
import Header from "./Header";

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
      <>
        <Header />
        <div className="min-h-[calc(100vh-4rem)] bg-[#FAF8F5] flex items-center justify-center px-4">
          <div className="text-center py-16 bg-white/85 border border-[#E7E5E4] rounded-3xl p-8 max-w-sm w-full shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#2F5E4E]/10 flex items-center justify-center mx-auto mb-4 animate-pulse">
              <User className="w-5 h-5 text-[#2F5E4E]" />
            </div>
            <p className="text-[#57534E] text-sm font-medium">
              Loading author profile...
            </p>
          </div>
        </div>
      </>
    );
  }

  const fullName = profileData?.user?.first_name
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
    <>
      <Header />
      <div className="relative min-h-screen bg-[#FAF8F5] text-[#1C1917] py-12 px-4 md:px-8 overflow-hidden">
        {/* Subtle Warm Background Accents */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-[#2F5E4E]/8 blur-[110px]" />
        <div className="pointer-events-none absolute bottom-10 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#D4A373]/15 blur-[120px]" />

        {/* Main Profile Container */}
        <div className="max-w-3xl mx-auto relative z-10 space-y-6">
          {/* Profile Card Header */}
          <div className="bg-white/90 backdrop-blur-sm border border-[#E7E5E4] rounded-3xl p-8 shadow-sm">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="w-24 h-24 rounded-full bg-[#2F5E4E] flex items-center justify-center text-[#FAF8F5] font-serif font-semibold text-2xl shadow-sm shrink-0">
                {initials}
              </div>

              <div className="text-center sm:text-left space-y-2 flex-1">
                <span className="text-xs font-semibold text-[#2F5E4E] uppercase tracking-[0.16em] block">
                  Publisher Profile
                </span>
                <h1 className="font-serif text-3xl md:text-4xl font-semibold text-[#1C1917] tracking-tight">
                  {fullName}
                </h1>
                <p className="text-[#57534E] text-sm">
                  {profileData?.user?.email || "author@blogwriter.com"}
                </p>
                <div className="pt-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#2F5E4E]/10 text-[#2F5E4E] border border-[#2F5E4E]/20">
                    Verified Contributor
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* User Stats Overview Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-white/90 border border-[#E7E5E4] rounded-2xl p-6 text-center shadow-xs">
              <p className="text-xs text-[#57534E] font-medium uppercase tracking-wider mb-1">
                Articles Published
              </p>
              <p className="font-serif text-3xl font-semibold text-[#1C1917]">
                {profileData?.count || 0}
              </p>
            </div>

            <div className="bg-white/90 border border-[#E7E5E4] rounded-2xl p-6 text-center shadow-xs">
              <p className="text-xs text-[#57534E] font-medium uppercase tracking-wider mb-1">
                Account Status
              </p>
              <p className="text-lg font-semibold text-[#2F5E4E]">Active</p>
            </div>

            <div className="col-span-2 md:col-span-1 bg-white/90 border border-[#E7E5E4] rounded-2xl p-6 text-center shadow-xs">
              <p className="text-xs text-[#57534E] font-medium uppercase tracking-wider mb-1">
                Role
              </p>
              <p className="text-lg font-semibold text-[#1C1917]">
                BlogWriter Author
              </p>
            </div>
          </div>

          {/* Account Details Panel */}
          <div className="bg-white/90 border border-[#E7E5E4] rounded-3xl p-8 space-y-6 shadow-xs">
            <h2 className="font-serif text-xl font-semibold text-[#1C1917] border-b border-[#E7E5E4] pb-4">
              Account Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-[#8C857B] text-xs font-medium uppercase tracking-wider mb-1">
                  Username
                </p>
                <p className="text-[#1C1917] font-medium">
                  @{profileData?.user?.username || "username"}
                </p>
              </div>

              <div>
                <p className="text-[#8C857B] text-xs font-medium uppercase tracking-wider mb-1">
                  Email Address
                </p>
                <p className="text-[#1C1917] font-medium">
                  {profileData?.user?.email || "Not specified"}
                </p>
              </div>

              <div>
                <p className="text-[#8C857B] text-xs font-medium uppercase tracking-wider mb-1">
                  First Name
                </p>
                <p className="text-[#1C1917] font-medium">
                  {profileData?.user?.first_name || "—"}
                </p>
              </div>

              <div>
                <p className="text-[#8C857B] text-xs font-medium uppercase tracking-wider mb-1">
                  Last Name
                </p>
                <p className="text-[#1C1917] font-medium">
                  {profileData?.user?.last_name || "—"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
