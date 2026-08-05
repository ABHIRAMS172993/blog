import React, { useState } from "react";
import { HiMenu } from "react-icons/hi";
import Sidebar from "./components/Sidebar";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 w-full h-16 bg-slate-950/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-6 shadow-lg z-50">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="p-2 -ml-2 rounded-lg hover:bg-white/5 text-slate-300 hover:text-white transition-all duration-200"
            aria-label="Open Navigation Menu"
          >
            <HiMenu size={22} />
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <span className="font-bold text-black text-base tracking-tighter">B</span>
            </div>
            <h1 className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              BlogWriter
            </h1>
          </div>
        </div>

        {/* Right-side AI status indicator for premium dashboard aesthetic */}
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-slate-400 tracking-wide uppercase hidden sm:inline-block">AI Online</span>
        </div>
      </header>

      {/* Sidebar */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* Push page content below fixed header */}
      <div className="h-16"></div>
    </>
  );
};

export default Header;