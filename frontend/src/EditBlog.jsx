import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const EditBlog = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const goNextPage = async () => {
    setLoading(true);

    // Wait for 2 seconds
    await new Promise((resolve) => setTimeout(resolve, 2000));

    navigate("/payment");
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center overflow-hidden px-4">
      {/* Ambient Gradient Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Glassmorphic Paywall Card */}
      <div className="max-w-md w-full backdrop-blur-md bg-white/[0.02] border border-white/5 p-8 rounded-3xl shadow-2xl relative z-10 text-center hover:border-emerald-500/10 transition-colors duration-500">
        
        {/* Crown Icon / Premium Badge */}
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-6">
          <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
          Premium{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Feature
          </span>
        </h1>

        {/* Supporting Copy */}
        <p className="text-slate-400 text-sm mt-3 leading-relaxed">
          Editing your posts requires an active subscription. Unlock unlimited publishing, tone matching, and SEO automation.
        </p>

        {/* Action Button */}
        <button
          onClick={goNextPage}
          disabled={loading}
          className="w-full mt-8 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/25 active:scale-98 disabled:opacity-55 disabled:cursor-not-allowed transition-all duration-200 uppercase tracking-wider text-xs flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              {/* Spinning Loading Indicator */}
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-black" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Redirecting...</span>
            </>
          ) : (
            <>
              <span>Subscribe to Unlock</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default EditBlog;