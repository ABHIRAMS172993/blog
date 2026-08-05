import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateBlog = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    image: null,
    content: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleForm = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("access");

    const data = new FormData();
    data.append("title", formData.title);
    data.append("subtitle", formData.subtitle);
    data.append("image", formData.image);
    data.append("content", formData.content);

    // Debug
    for (let pair of data.entries()) {
      console.log(pair[0], pair[1]);
    }

    try {
      await axios.post(
        "http://127.0.0.1:8000/create/",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Congrats! Your blog is created.");
      navigate("/home");
    } catch (error) {
      console.log(error.response);
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 py-12 px-4 overflow-hidden">
      {/* Ambient Gradient Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Glassmorphic Form Container Card */}
      <div className="max-w-3xl mx-auto backdrop-blur-md bg-white/[0.02] border border-white/5 p-8 md:p-10 rounded-3xl shadow-2xl relative z-10 hover:border-emerald-500/10 transition-colors duration-500">
        
        {/* Header */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-center mb-10 tracking-tight text-white">
          Create Your{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
            Blog
          </span>
        </h1>

        <form className="space-y-6" onSubmit={handleForm}>
          {/* Title Input */}
          <div>
            <label
              htmlFor="title"
              className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2.5"
            >
              Title
            </label>

            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all duration-200 text-sm"
              placeholder="Enter blog title"
            />
          </div>

          {/* Subtitle Input */}
          <div>
            <label
              htmlFor="subtitle"
              className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2.5"
            >
              Subtitle
            </label>

            <input
              type="text"
              id="subtitle"
              name="subtitle"
              value={formData.subtitle}
              onChange={handleChange}
              className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all duration-200 text-sm"
              placeholder="Enter blog subtitle"
            />
          </div>

          {/* Custom Feature Image Upload Zone */}
          <div>
            <label
              htmlFor="image"
              className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2.5"
            >
              Feature Image
            </label>

            {/* Custom Interactive File Label Wrapper */}
            <label className="relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-white/10 rounded-xl bg-slate-900/40 hover:bg-slate-900/60 hover:border-emerald-500/30 transition-all duration-200 cursor-pointer group">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg className="w-8 h-8 text-slate-500 group-hover:text-emerald-400 mb-2 transition-colors duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-xs text-slate-400 px-4 text-center">
                  {formData.image ? (
                    <span className="text-emerald-400 font-semibold">{formData.image.name}</span>
                  ) : (
                    <span>Click to upload cover image</span>
                  )}
                </p>
              </div>
              <input
                type="file"
                id="image"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Content TextArea */}
          <div>
            <label
              htmlFor="content"
              className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2.5"
            >
              Content
            </label>

            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              rows="10"
              className="w-full bg-slate-900/60 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all duration-200 text-sm leading-relaxed"
              placeholder="Write your blog content..."
            />
          </div>

          {/* Submit/Publish Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black font-extrabold py-4 rounded-xl shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/25 active:scale-98 transition-all duration-200 uppercase tracking-wider text-xs flex items-center justify-center gap-2"
          >
            <span>Publish Blog</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateBlog;