import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Lock } from "lucide-react";
import Header from "./Header";

const EditBlog = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const goNextPage = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    navigate("/payment");
  };

  return (
    <>
      <Header />
      <div className="relative min-h-[calc(100vh-4rem)] bg-[#FAF8F5] text-[#1C1917] flex items-center justify-center overflow-hidden px-4 py-12">
        {/* Subtle Warm Background Accents */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-[#2F5E4E]/8 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-[#D4A373]/18 blur-[120px]" />

        {/* Paywall Card */}
        <div className="max-w-md w-full bg-white/90 backdrop-blur-sm border border-[#E7E5E4] p-8 sm:p-10 rounded-3xl shadow-sm relative z-10 text-center">
          <div className="w-12 h-12 rounded-2xl bg-[#2F5E4E]/10 border border-[#2F5E4E]/20 flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-6 h-6 text-[#2F5E4E]" />
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2F5E4E] mb-2">
            Studio Pro
          </p>
          <h1 className="font-serif text-3xl font-semibold text-[#1C1917] tracking-tight">
            Premium <span className="italic text-[#2F5E4E]">Feature</span>
          </h1>

          <p className="text-[#57534E] text-sm mt-3 leading-relaxed">
            Editing your posts requires an active subscription. Unlock unlimited
            publishing, tone matching, and SEO automation.
          </p>

          <button
            onClick={goNextPage}
            disabled={loading}
            className="w-full mt-8 bg-[#2F5E4E] hover:bg-[#244A3D] text-[#FAF8F5] font-medium py-3.5 px-4 rounded-full shadow-sm active:scale-[0.98] disabled:opacity-55 disabled:cursor-not-allowed transition-all duration-200 text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-1 h-4 w-4 text-[#FAF8F5]"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span>Redirecting...</span>
              </>
            ) : (
              <>
                <span>Subscribe to Unlock</span>
                <Lock className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </>
  );
};

export default EditBlog;
