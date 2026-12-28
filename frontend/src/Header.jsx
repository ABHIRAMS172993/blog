import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenu, HiPlus } from "react-icons/hi";
import Sidebar from "./components/Sidebar";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 w-full h-16 bg-[#FAF8F5]/85 backdrop-blur-md border-b border-[#E7E5E4] flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="p-2 -ml-2 rounded-lg hover:bg-[#1C1917]/5 text-[#57534E] hover:text-[#1C1917] transition-colors duration-200 cursor-pointer"
            aria-label="Open Navigation Menu"
          >
            <HiMenu size={22} />
          </button>

          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2F5E4E] group-hover:scale-110 transition-transform duration-200" />
            <h1 className="font-serif font-semibold text-lg tracking-tight text-[#1C1917]">
              BlogWriter
            </h1>
          </Link>
        </div>

        {/* Right-side quick action */}
        <div className="flex items-center">
          <Link
            to="/create-blog"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#2F5E4E] hover:bg-[#244A3D] text-[#FAF8F5] text-xs font-medium transition-colors duration-200 shadow-sm"
          >
            <HiPlus size={14} />
            <span>New Blog</span>
          </Link>
        </div>
      </header>

      {/* Sidebar */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* Push page content below fixed header */}
      <div className="h-16" />
    </>
  );
};

export default Header;
