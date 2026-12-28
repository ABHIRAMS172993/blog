import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ImagePlus, Send } from "lucide-react";
import Header from "./Header";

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

    try {
      await axios.post("http://127.0.0.1:8000/create/", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Congrats! Your blog is created.");
      navigate("/home");
    } catch (error) {
      console.log(error.response);
    }
  };

  return (
    <>
      <Header />
      <div className="relative min-h-screen bg-[#FAF8F5] text-[#1C1917] py-12 px-4 overflow-hidden">
        {/* Subtle Warm Background Accents */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-[#2F5E4E]/8 blur-[110px]" />
        <div className="pointer-events-none absolute bottom-10 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#D4A373]/15 blur-[120px]" />

        {/* Form Container Card */}
        <div className="max-w-3xl mx-auto bg-white/90 backdrop-blur-sm border border-[#E7E5E4] p-8 md:p-10 rounded-3xl shadow-sm relative z-10">
          <div className="text-center mb-9">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2F5E4E] mb-2">
              New Article
            </p>
            <h1 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#1C1917]">
              Create Your{" "}
              <span className="italic text-[#2F5E4E]">Blog</span>
            </h1>
          </div>

          <form className="space-y-6" onSubmit={handleForm}>
            <div>
              <label
                htmlFor="title"
                className="block text-xs font-semibold text-[#57534E] uppercase tracking-wider mb-2"
              >
                Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full bg-[#FAF8F5] border border-[#D6D3CD] rounded-xl px-4 py-3 text-[#1C1917] placeholder-[#A8A29E] focus:outline-none focus:border-[#2F5E4E] focus:ring-2 focus:ring-[#2F5E4E]/15 transition-all duration-200 text-sm"
                placeholder="Enter blog title"
              />
            </div>

            <div>
              <label
                htmlFor="subtitle"
                className="block text-xs font-semibold text-[#57534E] uppercase tracking-wider mb-2"
              >
                Subtitle
              </label>
              <input
                type="text"
                id="subtitle"
                name="subtitle"
                value={formData.subtitle}
                onChange={handleChange}
                className="w-full bg-[#FAF8F5] border border-[#D6D3CD] rounded-xl px-4 py-3 text-[#1C1917] placeholder-[#A8A29E] focus:outline-none focus:border-[#2F5E4E] focus:ring-2 focus:ring-[#2F5E4E]/15 transition-all duration-200 text-sm"
                placeholder="Enter blog subtitle"
              />
            </div>

            <div>
              <label
                htmlFor="image"
                className="block text-xs font-semibold text-[#57534E] uppercase tracking-wider mb-2"
              >
                Feature Image
              </label>

              <label className="relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-[#D6D3CD] rounded-2xl bg-[#FAF8F5] hover:bg-[#F3EFEA] hover:border-[#2F5E4E]/50 transition-all duration-200 cursor-pointer group">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <ImagePlus className="w-7 h-7 text-[#8C857B] group-hover:text-[#2F5E4E] mb-2 transition-colors duration-200" />
                  <p className="text-xs text-[#57534E] px-4 text-center">
                    {formData.image ? (
                      <span className="text-[#2F5E4E] font-semibold">
                        {formData.image.name}
                      </span>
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

            <div>
              <label
                htmlFor="content"
                className="block text-xs font-semibold text-[#57534E] uppercase tracking-wider mb-2"
              >
                Content
              </label>
              <textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleChange}
                rows="10"
                className="w-full bg-[#FAF8F5] border border-[#D6D3CD] rounded-xl px-4 py-3 text-[#1C1917] placeholder-[#A8A29E] focus:outline-none focus:border-[#2F5E4E] focus:ring-2 focus:ring-[#2F5E4E]/15 transition-all duration-200 text-sm leading-relaxed"
                placeholder="Write your blog content..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#2F5E4E] hover:bg-[#244A3D] text-[#FAF8F5] font-medium py-3.5 rounded-full shadow-sm active:scale-[0.99] transition-all duration-200 text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Publish Blog</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default CreateBlog;
