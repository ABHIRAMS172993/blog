import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Trash2, Trash } from "lucide-react";
import { TrashIcon } from "@heroicons/react/24/outline";
import axios from "axios";

const BlogDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blogData, setBlogData] = useState(null);
  const [commentInput, setCommentInput] = useState("");
  const [comments, setComments] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchBlogDetail = async () => {
      const token = localStorage.getItem("access");

      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/blog/${id}/`,
          {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
          }
        );

        setBlogData(res.data);
        if (res.data.comments) {
          setComments(res.data.comments);
        }
      } catch (err) {
        console.error("Error fetching blog details:", err);
      }
    };

    fetchBlogDetail();
  }, [id]);


 const handleDeleteComment = async (commentId) => {
  const token = localStorage.getItem("access");
  if (!token) {
    navigate("/login");
    return;
  }

  if (!window.confirm("Are you sure you want to delete this comment?")) {
    return;
  }

  // Safely clean base URL regardless of .env spaces or slashes
  const rawUrl = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").trim();
  const cleanUrl = rawUrl.replace(/\/+$/, "");

  try {
    await axios.delete(`${cleanUrl}/blog/${commentId}/comments/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    // Remove comment immediately from React state (coercing ID comparison safely)
    setComments((prevComments) =>
      prevComments.filter((comment) => String(comment.id) !== String(commentId))
    );
  } catch (err) {
    console.error("Error deleting comment:", err);
    alert(
      err.response?.data?.error || 
      err.response?.data?.detail || 
      "Failed to delete comment. Please try again."
    );
  }
};

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentInput.trim()) return;

    const token = localStorage.getItem("access");
    if (!token) {
      navigate("/login");
      return;
    }

    setSubmitting(true);
    setErrorMessage("");

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/blog/${id}/comments/`,
        { content: commentInput.trim() },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Prepend newly created comment
      setComments((prev) => [res.data, ...prev]);
      setCommentInput("");
    } catch (err) {
      console.error("Error posting comment:", err);
      if (err.response?.status === 401) {
        localStorage.removeItem("access");
        navigate("/login");
      } else {
        setErrorMessage(
          err.response?.data?.content?.[0] ||
          err.response?.data?.detail ||
          "Failed to post comment. Please try again."
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (!blogData) {
    return (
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

  const authorName = blogData.first_name ? `${blogData.first_name} ${blogData.last_name}` : blogData.username;
  const initials = authorName ? authorName.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase() : "BW";

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 py-12 px-4 md:px-8 overflow-hidden">
      {/* Ambient Lighting Background */}
      <div className="absolute top-1/4 left-1/4 w-[550px] h-[550px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[550px] h-[550px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-3xl mx-auto relative z-10 space-y-12">
        
        {/* Blog Post Article */}
        <article>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors duration-200 text-sm font-semibold group cursor-pointer"
          >
            <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to Articles</span>
          </button>

          {/* Post Header */}
          <div className="space-y-4 mb-8">
            {blogData.subtitle && (
              <span className="text-xs font-bold text-teal-400/90 font-mono uppercase tracking-wider block">
                {blogData.subtitle}
              </span>
            )}

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              {blogData.title}
            </h1>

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

          {/* Feature Image Banner */}
          {blogData.image && (
            <div className="rounded-3xl border border-white/5 shadow-2xl overflow-hidden mb-10 aspect-video relative group">
              <img
                src={blogData.image.startsWith("http") ? blogData.image : `${import.meta.env.VITE_API_URL}${blogData.image}`}
                alt={blogData.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-101"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent pointer-events-none" />
            </div>
          )}

          {/* Post Body */}
          <p className="text-slate-300 font-serif leading-relaxed text-lg tracking-wide border-t border-white/5 pt-8 whitespace-pre-wrap">
            {blogData.content}
          </p>
        </article>

        {/* Comments Section */}
        <section className="border-t border-white/10 pt-10">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
              Comments
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {comments.length}
              </span>
            </h2>
          </div>

          {/* Comment Form */}
          <form onSubmit={handleCommentSubmit} className="mb-10">
            <div className="backdrop-blur-md bg-white/[0.02] border border-white/10 rounded-2xl p-4 focus-within:border-emerald-500/50 transition-all duration-300 shadow-lg">
              <textarea
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Share your thoughts or feedback on this article..."
                rows={3}
                className="w-full bg-transparent text-slate-200 placeholder-slate-500 text-sm focus:outline-none resize-none"
              />
              {errorMessage && (
                <p className="text-rose-400 text-xs font-medium mt-1">{errorMessage}</p>
              )}
              <div className="flex justify-end pt-3 border-t border-white/5">
                <button
                  type="submit"
                  disabled={submitting || !commentInput.trim()}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-semibold text-sm hover:opacity-90 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  {submitting ? "Posting..." : "Post Comment"}
                </button>
              </div>
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-4">
            {comments.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl">
                <p className="text-slate-500 text-sm">No comments yet. Be the first to start the conversation!</p>
              </div>
            ) : (
              comments.map((item, idx) => {
                const commentAuthor = item.username || item.user?.username || "Reader";
                const commentInitials = commentAuthor.slice(0, 2).toUpperCase();

                return (
                  <div
                    key={item.id || idx}
                    className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm transition-colors hover:border-white/10"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center text-xs font-bold">
                        {commentInitials}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-slate-200">{commentAuthor}</h4>
                        <span className="text-[11px] text-slate-500">
                          {item.created_at
                            ? new Date(item.created_at).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              })
                            : "Just now"}
                        </span>
                      </div>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed pl-11">
                      {item.content || item.text}
                    </p>

                    <button className="absolute bottom-3.5 right-3.5 p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all duration-200 cursor-pointer"
                    onClick={() => handleDeleteComment(item.id)}>
                      <TrashIcon className="w-5 h-5" />
                    </button>

                  </div>
                );
              })
            )}
          </div>
        </section>

      </div>
    </div>
  );
};

export default BlogDetail;