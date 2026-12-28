import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { TrashIcon } from "@heroicons/react/24/outline";
import { ArrowLeft, BookOpen } from "lucide-react";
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

    const rawUrl = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").trim();
    const cleanUrl = rawUrl.replace(/\/+$/, "");

    try {
      await axios.delete(`${cleanUrl}/blog/${commentId}/comments/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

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
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-4">
        <div className="text-center py-16 bg-white/85 border border-[#E7E5E4] rounded-3xl p-8 max-w-sm w-full shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-[#2F5E4E]/10 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <BookOpen className="w-5 h-5 text-[#2F5E4E]" />
          </div>
          <p className="text-[#57534E] text-sm font-medium">
            Loading blog post details...
          </p>
        </div>
      </div>
    );
  }

  const authorName = blogData.first_name
    ? `${blogData.first_name} ${blogData.last_name}`
    : blogData.username;
  const initials = authorName
    ? authorName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .substring(0, 2)
        .toUpperCase()
    : "BW";

  return (
    <div className="relative min-h-screen bg-[#FAF8F5] text-[#1C1917] py-12 px-4 md:px-8 overflow-hidden selection:bg-[#2F5E4E]/15">
      {/* Subtle Warm Background Accents */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-[#2F5E4E]/8 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-10 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#D4A373]/15 blur-[120px]" />

      {/* Main Container */}
      <div className="max-w-3xl mx-auto relative z-10 space-y-12">
        {/* Blog Post Article */}
        <article>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-[#57534E] hover:text-[#1C1917] mb-8 transition-colors duration-200 text-sm font-medium group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-0.5 transition-transform duration-200" />
            <span>Back to Articles</span>
          </button>

          {/* Post Header */}
          <div className="space-y-4 mb-8">
            {blogData.subtitle && (
              <span className="text-xs font-semibold text-[#2F5E4E] uppercase tracking-[0.16em] block">
                {blogData.subtitle}
              </span>
            )}

            <h1 className="font-serif text-4xl md:text-5xl font-semibold tracking-tight text-[#1C1917] leading-[1.15]">
              {blogData.title}
            </h1>

            <div className="flex items-center gap-3 pt-4 border-b border-[#E7E5E4] pb-6">
              <div className="w-10 h-10 rounded-full bg-[#2F5E4E] flex items-center justify-center text-[#FAF8F5] font-semibold text-sm shadow-sm">
                {initials}
              </div>
              <div>
                <p className="text-sm font-semibold text-[#1C1917]">{authorName}</p>
                <p className="text-xs text-[#8C857B]">
                  Contributor • BlogWriter Publisher
                </p>
              </div>
            </div>
          </div>

          {blogData.image && (
            <div className="rounded-3xl border border-[#E7E5E4] shadow-md overflow-hidden mb-10 aspect-video relative group bg-[#F3EFEA]">
              <img
                src={
                  blogData.image.startsWith("http")
                    ? blogData.image
                    : `${import.meta.env.VITE_API_URL}${blogData.image}`
                }
                alt={blogData.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.01]"
              />
            </div>
          )}

          {/* Post Body */}
          <div className="text-[#292524] font-serif leading-[1.85] text-lg border-t border-[#E7E5E4] pt-8 whitespace-pre-wrap">
            {blogData.content}
          </div>
        </article>

        {/* Comments Section */}
        <section className="border-t border-[#E7E5E4] pt-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-[#1C1917] tracking-tight flex items-center gap-3">
              Comments
              <span className="text-xs font-sans font-semibold px-2.5 py-1 rounded-full bg-[#2F5E4E]/10 text-[#2F5E4E] border border-[#2F5E4E]/20">
                {comments.length}
              </span>
            </h2>
          </div>

          {/* Comment Form */}
          <form onSubmit={handleCommentSubmit} className="mb-8">
            <div className="bg-white/90 border border-[#D6D3CD] rounded-2xl p-4 focus-within:border-[#2F5E4E] focus-within:ring-2 focus-within:ring-[#2F5E4E]/15 transition-all duration-200 shadow-sm">
              <textarea
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Share your thoughts or feedback on this article..."
                rows={3}
                className="w-full bg-transparent text-[#1C1917] placeholder-[#A8A29E] text-sm focus:outline-none resize-none"
              />
              {errorMessage && (
                <p className="text-rose-700 text-xs font-medium mt-1">
                  {errorMessage}
                </p>
              )}
              <div className="flex justify-end pt-3 border-t border-[#E7E5E4]">
                <button
                  type="submit"
                  disabled={submitting || !commentInput.trim()}
                  className="px-5 py-2 rounded-full bg-[#2F5E4E] hover:bg-[#244A3D] text-[#FAF8F5] font-medium text-sm active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  {submitting ? "Posting..." : "Post Comment"}
                </button>
              </div>
            </div>
          </form>

          <div className="space-y-4">
            {comments.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-[#D6D3CD] bg-[#F3EFEA]/50 rounded-2xl">
                <p className="text-[#57534E] text-sm">
                  No comments yet. Be the first to start the conversation!
                </p>
              </div>
            ) : (
              comments.map((item, idx) => {
                const commentAuthor =
                  item.username || item.user?.username || "Reader";
                const commentInitials = commentAuthor.slice(0, 2).toUpperCase();

                return (
                  <div
                    key={item.id || idx}
                    className="relative p-5 pr-12 rounded-2xl bg-white/85 border border-[#E7E5E4] shadow-xs transition-colors hover:border-[#D6D3CD]"
                  >
                    <div className="flex items-center gap-3 mb-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#F3EFEA] border border-[#E7E5E4] text-[#2F5E4E] flex items-center justify-center text-xs font-bold">
                        {commentInitials}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-[#1C1917]">
                          {commentAuthor}
                        </h4>
                        <span className="text-[11px] text-[#8C857B]">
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
                    <p className="text-[#44403C] text-sm leading-relaxed pl-11">
                      {item.content || item.text}
                    </p>

                    <button
                      type="button"
                      aria-label="Delete comment"
                      className="absolute top-4 right-4 p-1.5 text-[#8C857B] hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors duration-200 cursor-pointer"
                      onClick={() => handleDeleteComment(item.id)}
                    >
                      <TrashIcon className="w-4 h-4" />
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
