import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-[#FAF8F5] text-[#1C1917] flex flex-col overflow-hidden selection:bg-[#2F5E4E]/15 selection:text-[#1C1917]">
      {/* Over-the-Top Editorial Background UI */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Bold Multi-Tone Sunlight & Aura Blooms */}
        <div className="absolute -top-48 -left-40 w-[48rem] h-[48rem] rounded-full bg-[#2F5E4E]/18 blur-[130px]" />
        <div className="absolute -top-24 right-[-10%] w-[44rem] h-[44rem] rounded-full bg-[#D4A373]/30 blur-[120px]" />
        <div className="absolute bottom-[-18%] right-[12%] w-[42rem] h-[36rem] rounded-full bg-[#D97757]/20 blur-[130px]" />
        <div className="absolute bottom-[-10%] -left-24 w-[32rem] h-[32rem] rounded-full bg-[#2F5E4E]/12 blur-[110px]" />

        {/* Architectural Perspective Grid */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(28, 25, 23, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(28, 25, 23, 0.05) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 85% 80% at 55% 45%, black 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 80% at 55% 45%, black 35%, transparent 100%)",
          }}
        />

        {/* Sweeping Gradient Ribbons, Topographic Waves & Orbital Geometry */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="ribbonSage"
              x1="0"
              y1="0"
              x2="1440"
              y2="900"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#2F5E4E" stopOpacity="0.02" />
              <stop offset="50%" stopColor="#2F5E4E" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#D4A373" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient
              id="ribbonTerra"
              x1="1440"
              y1="150"
              x2="100"
              y2="850"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#D97757" stopOpacity="0.18" />
              <stop offset="55%" stopColor="#D4A373" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#2F5E4E" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient
              id="strokeGold"
              x1="200"
              y1="750"
              x2="1380"
              y2="180"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#2F5E4E" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#C88A3B" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#D97757" stopOpacity="0.3" />
            </linearGradient>
          </defs>

          {/* Translucent Flowing Ribbon Bands */}
          <path
            d="M-120 760C180 540 440 820 820 560C1140 340 1280 120 1560 180L1560 360C1260 310 1120 520 800 720C440 940 180 680 -120 880Z"
            fill="url(#ribbonSage)"
          />
          <path
            d="M-80 860C240 620 520 870 900 610C1180 418 1320 240 1580 310L1580 450C1310 385 1170 555 880 740C520 970 240 740 -80 940Z"
            fill="url(#ribbonTerra)"
          />

          {/* Crisp Contour Linework */}
          <path
            d="M-140 680C180 500 440 780 810 560C1120 375 1290 140 1560 210"
            stroke="url(#strokeGold)"
            strokeWidth="1.75"
          />
          <path
            d="M-100 735C220 555 480 835 850 615C1160 430 1330 195 1600 265"
            stroke="#2F5E4E"
            strokeWidth="1.2"
            strokeOpacity="0.28"
          />
          <path
            d="M-60 790C260 610 520 890 890 670C1200 485 1370 250 1640 320"
            stroke="#D97757"
            strokeWidth="1.15"
            strokeOpacity="0.25"
          />

          {/* Orbital Editorial Astrolabe (Right Side) */}
          <g transform="translate(1130 410)">
            <circle r="320" stroke="#2F5E4E" strokeWidth="1" strokeOpacity="0.18" />
            <circle
              r="255"
              stroke="#C88A3B"
              strokeWidth="1.25"
              strokeOpacity="0.28"
              strokeDasharray="8 10"
            />
            <circle r="190" stroke="#D97757" strokeWidth="1" strokeOpacity="0.24" />
            <circle
              r="120"
              stroke="#2F5E4E"
              strokeWidth="1.25"
              strokeOpacity="0.22"
              strokeDasharray="3 6"
            />
            <line
              x1="-350"
              y1="0"
              x2="350"
              y2="0"
              stroke="#1C1917"
              strokeWidth="0.75"
              strokeOpacity="0.08"
            />
            <line
              x1="0"
              y1="-350"
              x2="0"
              y2="350"
              stroke="#1C1917"
              strokeWidth="0.75"
              strokeOpacity="0.08"
            />
            <circle cx="255" cy="0" r="5" fill="#D97757" fillOpacity="0.55" />
            <circle cx="-135" cy="-135" r="4" fill="#2F5E4E" fillOpacity="0.55" />
            <circle cx="85" cy="170" r="3.5" fill="#C88A3B" fillOpacity="0.65" />
          </g>
        </svg>

        {/* Fine Archival Paper Grain */}
        <div
          className="absolute inset-0 opacity-[0.04] mix-blend-multiply"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Top Navigation Aligned to Full Grid */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-7 flex items-center justify-between">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#2F5E4E] group-hover:scale-110 transition-transform duration-200" />
          <span className="font-serif text-xl font-semibold tracking-tight text-[#1C1917]">
            BlogWriter
          </span>
        </button>

        <nav className="flex items-center gap-6">
          <button
            onClick={() => navigate("/login")}
            className="text-sm font-medium text-[#57534E] hover:text-[#1C1917] transition-colors duration-200 cursor-pointer"
          >
            Sign in
          </button>
          <button
            onClick={() => navigate("/register")}
            className="px-4 py-2 rounded-full text-sm font-medium bg-[#1C1917] text-[#FAF8F5] hover:bg-[#2F5E4E] transition-colors duration-200 cursor-pointer shadow-sm"
          >
            Get started
          </button>
        </nav>
      </header>

      {/* Aligned 2-Column Editorial Hero */}
      <main className="relative z-10 flex-1 flex items-center w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pb-16">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          {/* Left Column: Hero Copy */}
          <div className="lg:col-span-7 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2F5E4E] mb-5">
              Editorial Publishing Studio
            </p>

            <h1 className="font-serif text-4xl sm:text-6xl font-medium tracking-tight leading-[1.1] text-[#1C1917]">
              A quiet place to write{" "}
              <span className="italic text-[#2F5E4E]">stories that last.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#57534E] leading-relaxed max-w-lg">
              Turn fleeting thoughts into thoughtful essays. BlogWriter brings
              together clean typography, gentle AI assistance, and effortless
              publishing.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                onClick={() => navigate("/register")}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#2F5E4E] text-[#FAF8F5] text-sm font-medium hover:bg-[#244A3D] active:scale-[0.98] transition-all duration-200 cursor-pointer shadow-lg shadow-[#2F5E4E]/20"
              >
                <span>Start writing</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform duration-200" />
              </button>

              <button
                onClick={() => navigate("/home")}
                className="px-7 py-3.5 rounded-full border border-[#D6D3CD] bg-white/65 backdrop-blur-sm hover:bg-white/90 text-sm font-medium text-[#1C1917] transition-all duration-200 cursor-pointer"
              >
                Read stories
              </button>
            </div>
          </div>

          {/* Right Column: Aligned Floating Manuscript Cards */}
          <div className="hidden lg:flex lg:col-span-5 justify-end items-center pointer-events-none">
            <div className="relative w-80 h-96">
              <div className="absolute right-0 top-0 w-72 h-88 rounded-3xl bg-white/50 backdrop-blur-md border border-white/75 shadow-2xl shadow-[#1C1917]/5 rotate-6 p-6">
                <div className="flex items-center gap-2 mb-5">
                  <span className="w-2 h-2 rounded-full bg-[#2F5E4E]/60" />
                  <div className="h-2 w-20 rounded-full bg-[#1C1917]/10" />
                </div>
                <div className="h-4 w-44 rounded-full bg-[#1C1917]/12 mb-3" />
                <div className="h-4 w-32 rounded-full bg-[#2F5E4E]/20 mb-7" />
                <div className="space-y-3">
                  <div className="h-2.5 w-full rounded-full bg-[#1C1917]/8" />
                  <div className="h-2.5 w-5/6 rounded-full bg-[#1C1917]/8" />
                  <div className="h-2.5 w-4/6 rounded-full bg-[#1C1917]/8" />
                  <div className="h-2.5 w-full rounded-full bg-[#1C1917]/6" />
                  <div className="h-2.5 w-3/4 rounded-full bg-[#1C1917]/6" />
                </div>
              </div>

              <div className="absolute right-14 top-16 w-64 h-72 rounded-3xl bg-[#F3EFEA]/75 backdrop-blur-md border border-white/85 shadow-xl shadow-[#2F5E4E]/10 -rotate-6 p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="h-2 w-14 rounded-full bg-[#D97757]/35" />
                  <div className="w-5 h-5 rounded-full bg-[#2F5E4E]/15" />
                </div>
                <div className="h-3.5 w-36 rounded-full bg-[#1C1917]/12 mb-2.5" />
                <div className="h-3.5 w-24 rounded-full bg-[#1C1917]/10 mb-6" />
                <div className="space-y-2.5">
                  <div className="h-2 w-full rounded-full bg-[#1C1917]/8" />
                  <div className="h-2 w-11/12 rounded-full bg-[#1C1917]/8" />
                  <div className="h-2 w-4/5 rounded-full bg-[#1C1917]/8" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
