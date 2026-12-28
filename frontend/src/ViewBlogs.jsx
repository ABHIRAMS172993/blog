import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import Header from "./Header";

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
    <>
      <Header />
      <div className="relative min-h-screen bg-[#FAF8F5] text-[#1C1917] py-12 overflow-hidden px-4">
        {/* Subtle Warm Background Accents */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-[#2F5E4E]/8 blur-[110px]" />
        <div className="pointer-events-none absolute bottom-10 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#D4A373]/15 blur-[120px]" />

        {/* Header Title Section */}
        <div className="max-w-4xl mx-auto px-2 mb-10 relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2F5E4E] mb-2">
            Your Library
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-semibold text-[#1C1917] tracking-tight">
            Here are your{" "}
            <span className="italic text-[#2F5E4E]">Blogs</span>
          </h1>
          <p className="text-[#57534E] text-sm mt-1.5">
            Manage and view the articles you have created.
          </p>
        </div>

        {/* Cards List Container */}
        <div className="max-w-4xl mx-auto flex flex-col gap-6 relative z-10">
          {loading ? (
            <div className="text-center py-20 bg-white/80 border border-[#E7E5E4] rounded-3xl p-8">
              <div className="w-12 h-12 rounded-2xl bg-[#2F5E4E]/10 flex items-center justify-center mx-auto mb-4 animate-pulse">
                <BookOpen className="w-5 h-5 text-[#2F5E4E]" />
              </div>
              <p className="text-[#57534E] text-sm font-medium">
                Fetching your blogs from the database...
              </p>
            </div>
          ) : error ? (
            <div className="text-center py-16 bg-white/80 border border-rose-200 rounded-3xl p-8">
              <p className="text-rose-700 text-sm font-medium">
                Unable to load your blogs. Please make sure you are logged in.
              </p>
              <button
                onClick={() => navigate("/login")}
                className="mt-5 inline-flex items-center gap-2 bg-[#2F5E4E] hover:bg-[#244A3D] text-[#FAF8F5] font-medium px-6 py-2.5 rounded-full transition-colors duration-200 text-sm cursor-pointer"
              >
                Go to Login
              </button>
            </div>
          ) : storeData.length === 0 ? (
            <div className="text-center py-20 bg-white/80 border border-[#E7E5E4] rounded-3xl p-8">
              <p className="font-serif text-xl font-semibold text-[#1C1917]">
                No blogs yet
              </p>
              <p className="text-[#57534E] text-sm mt-1.5">
                Start writing your first article to see it here.
              </p>
              <button
                onClick={() => navigate("/create-blog")}
                className="mt-6 inline-flex items-center gap-2 bg-[#2F5E4E] hover:bg-[#244A3D] text-[#FAF8F5] font-medium px-6 py-2.5 rounded-full transition-colors duration-200 text-sm cursor-pointer"
              >
                Create Your First Blog
              </button>
            </div>
          ) : (
            storeData.map((item) => (
              <article
                key={item.id}
                className="bg-white/85 backdrop-blur-sm border border-[#E7E5E4] hover:border-[#2F5E4E]/35 rounded-3xl p-7 sm:p-8 shadow-sm hover:shadow-md relative group transition-all duration-300"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  {item.subtitle ? (
                    <span className="text-xs font-semibold text-[#2F5E4E] uppercase tracking-wider">
                      {item.subtitle}
                    </span>
                  ) : (
                    <span />
                  )}
                  <span className="text-xs font-medium text-[#57534E] bg-[#F3EFEA] border border-[#E7E5E4] px-2.5 py-0.5 rounded-full">
                    {getReadingTime(item.content)} min read
                  </span>
                </div>

                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#1C1917] group-hover:text-[#2F5E4E] transition-colors duration-200">
                  {item.title}
                </h2>

                <p className="text-[#57534E] mt-3.5 leading-relaxed text-sm md:text-base">
                  {item.content.substring(0, 250)}
                  {item.content.length > 250 && "..."}
                </p>

                <button
                  onClick={() => navigate(`/blog/${item.id}`)}
                  className="mt-6 inline-flex items-center gap-2 bg-[#1C1917] hover:bg-[#2F5E4E] text-[#FAF8F5] font-medium px-5 py-2.5 rounded-full transition-colors duration-200 text-sm cursor-pointer"
                >
                  <span>View More</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform duration-200" />
                </button>
              </article>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default ViewBlogs;
