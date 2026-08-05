import React from "react";
import {useNavigate} from "react-router-dom"
const HomePage = () => {

  const navigate = useNavigate()
  return (
    <div className="relative min-h-screen bg-slate-950 flex items-center justify-center overflow-hidden px-4">
      {/* Ambient Gradient Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
      {/* Embedded CSS for seamless animations out-of-the-box */}
      <div className="text-center z-10 max-w-xl w-full mx-auto">
        {/* Glassmorphic Card Container */}
        <div className="overflow-hidden backdrop-blur-md bg-white/[0.02] border border-white/10 p-8 rounded-3xl shadow-2xl relative group hover:border-emerald-500/30 transition-all duration-500">
          
          {/* Hover Glow Highlight */}
          <div className="absolute -inset-px bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          
          {/* Sparkle Announcement Badge */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 mb-6 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            AI Content Generator
          </div>
          {/* Marquee Heading Container */}
          <div className="w-full overflow-hidden relative py-2">
            {/* Fade-out left and right edges */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />
            
            <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400 whitespace-nowrap animate-marquee-smooth uppercase tracking-wide">
              Welcome to BlogWriter
            </h1>
          </div>
          
          {/* Engaging Subtext */}
          <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm mx-auto">
            Transform your ideas into captivating blog posts with BlogWriter. A simple platform to write, organize, and publish your stories.
          </p>
        </div>
        {/* Call to Action Button */}
        <button className="mt-8 relative group inline-flex items-center gap-2 bg-white text-slate-950 font-bold px-8 py-4 rounded-xl hover:bg-slate-100 active:scale-95 transition-all duration-300 shadow-lg shadow-white/5 hover:shadow-emerald-500/25"
        onClick = {() => navigate("/register")}>
          <span>Explore Now</span>
          <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};
export default HomePage;