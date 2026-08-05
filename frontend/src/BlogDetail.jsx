import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blogData, setBlogData] = useState(null);

  useEffect(() => {
    const blogDetail = async () => {
      const token = localStorage.getItem("access");

      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/blog/${id}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setBlogData(res.data);
        console.log(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    blogDetail();
  }, [id]);

  if (!blogData) {
    return (
      /* Premium Centered Loading State Spinner */
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
        <div className="text-center py-20 backdrop-blur-md bg-white/[0.01] border border-white/5 rounded-3xl p-8 max-w-sm w-full">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 4a2 2 0 00-2-2m-2 3h.01M5.5 8.5H12M5.5 12H12M5.5 15.5H8" />
            </svg>
          </div>
          <p className="text-slate-400 text-sm font-medium animate-pulse">Loading blog post details...</p>
        </div>
      </div>
    );
  }

  // Generate avatar initials dynamically based on author details
  const authorName = blogData.first_name ? `${blogData.first_name} ${blogData.last_name}` : blogData.username;
  const initials = authorName ? authorName.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase() : "BW";

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 py-12 px-4 md:px-8 overflow-hidden">
      {/* Dynamic Radial Ambient Lights */}
      <div className="absolute top-1/4 left-1/4 w-[550px] h-[550px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[550px] h-[550px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Centered Modern Reading Container */}
      <article className="max-w-3xl mx-auto relative z-10">
        
        {/* Back Link Control */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors duration-200 text-sm font-semibold group"
        >
          <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back to Articles</span>
        </button>

        {/* Blog Post Headers */}
        <div className="space-y-4 mb-8">
          {/* Subtitle formatted as a sleek category tag */}
          {blogData.subtitle && (
            <span className="text-xs font-bold text-teal-400/90 font-mono uppercase tracking-wider block">
              {blogData.subtitle}
            </span>
          )}

          {/* Heading title with high-contrast text */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            {blogData.title}
          </h1>

          {/* Author badge layout */}
          <div className="flex items-center gap-3 pt-4 border-b border-white/5 pb-6">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-slate-950 font-bold text-sm shadow-md">
              {initials}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-200">{authorName}</p>
              <p className="text-xs text-slate-500">Contributor • BlogWriter Publisher</p>
            </div>
          </div>
        </div>

        {/* Modern Rounded Feature Image Banner */}
        {blogData.image && (
          <div className="rounded-3xl border border-white/5 shadow-2xl overflow-hidden mb-10 aspect-video relative group">
            <img 
              src={`${import.meta.env.VITE_API_URL}/${blogData.image}`} 
              alt={blogData.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-101"
            />
            {/* Soft gradient shadow on image */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent pointer-events-none" />
          </div>
        )}

        {/* Post body content paragraph supporting paragraph separation */}
        <p className="text-slate-300 font-serif leading-relaxed text-lg tracking-wide border-t border-white/5 pt-8 whitespace-pre-wrap">
          {blogData.content}
        </p>

      </article>
    </div>
  );
};

export default BlogDetail;