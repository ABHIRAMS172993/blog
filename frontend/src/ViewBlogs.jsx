import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ViewBlogs = () => {
  const navigate = useNavigate();
  const [storeData, setStoreData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const getReadingTime = (text = "") => {
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
  };

  useEffect(() => {
    const token = localStorage.getItem("access");

    axios
      .get("http://127.0.0.1:8000/view_user/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setStoreData(res.data);
        setError(false);
      })
      .catch((err) => {
        console.log(err);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-950 py-12 overflow-hidden px-4">
      {/* Ambient Gradient Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header Title Section */}
      <div className="max-w-4xl mx-auto px-4 mb-10 relative z-10">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Here are your{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Blogs
          </span>
        </h1>
        <p className="text-slate-400 text-sm mt-2">Manage and view the articles you have created.</p>
      </div>

      {/* Cards List Container */}
      <div className="container max-w-4xl mx-auto flex flex-col gap-8 relative z-10">
        {loading ? (
          /* Loading State Skeleton */
          <div className="text-center py-20 backdrop-blur-md bg-white/[0.01] border border-white/5 rounded-3xl p-8">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-4 animate-pulse">
              <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 4a2 2 0 00-2-2m-2 3h.01M5.5 8.5H12M5.5 12H12M5.5 15.5H8" />
              </svg>
            </div>
            <p className="text-slate-400 text-sm font-medium">Fetching your blogs from the database...</p>
          </div>
        ) : error ? (
          /* Error State */
          <div className="text-center py-16 backdrop-blur-md bg-white/[0.01] border border-rose-500/20 rounded-3xl p-8">
            <p className="text-rose-400 text-sm font-medium">Unable to load your blogs. Please make sure you are logged in.</p>
            <button
              onClick={() => navigate("/login")}
              className="mt-5 inline-flex items-center gap-2 bg-white text-slate-950 font-bold px-5 py-2.5 rounded-xl hover:bg-slate-100 active:scale-95 transition-all duration-200 text-sm"
            >
              Go to Login
            </button>
          </div>
        ) : storeData.length === 0 ? (
          /* Empty State */
          <div className="text-center py-20 backdrop-blur-md bg-white/[0.01] border border-white/5 rounded-3xl p-8">
            <p className="text-white text-lg font-semibold">No blogs yet</p>
            <p className="text-slate-400 text-sm mt-1">Start writing your first article to see it here.</p>
            <button
              onClick={() => navigate("/create-blog")}
              className="mt-6 inline-flex items-center gap-2 bg-emerald-500 text-slate-950 font-bold px-6 py-2.5 rounded-xl hover:bg-emerald-400 active:scale-95 transition-all duration-200 text-sm"
            >
              Create Your First Blog
            </button>
          </div>
        ) : (
          storeData.map((item) => (
            /* Glassmorphic Blog Card */
            <div
              key={item.id}
              className="backdrop-blur-md bg-white/[0.02] border border-white/5 hover:border-emerald-500/30 rounded-3xl p-8 shadow-2xl relative group transition-all duration-300 w-full overflow-hidden"
            >
              {/* Card Hover Glow Layer */}
              <div className="absolute -inset-px bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="relative z-10">
                {/* Meta details / Subtitle & Reading Time */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  {item.subtitle ? (
                    <span className="text-xs font-bold text-teal-400/90 font-mono uppercase tracking-wider">
                      {item.subtitle}
                    </span>
                  ) : (
                    <span />
                  )}
                  <span className="text-xs font-medium text-slate-400 bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full">
                    {getReadingTime(item.content)} min read
                  </span>
                </div>

                {/* Card Title */}
                <h2 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300 group-hover:text-emerald-400 transition-colors duration-300">
                  {item.title}
                </h2>

                {/* Substring preview of content */}
                <p className="text-slate-400 mt-4 leading-relaxed font-sans text-sm md:text-base">
                  {item.content.substring(0, 250)}
                  {item.content.length > 250 && "..."}
                </p>

                {/* Action button */}
                <button
                  onClick={() => navigate(`/blog/${item.id}`)}
                  className="mt-6 relative inline-flex items-center gap-1.5 bg-white text-slate-950 font-bold px-6 py-2.5 rounded-xl hover:bg-slate-100 active:scale-95 transition-all duration-300 shadow-md hover:shadow-emerald-500/20 text-sm"
                >
                  <span>View More</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ViewBlogs;