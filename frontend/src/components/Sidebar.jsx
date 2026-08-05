import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUser,
  FaBook,
  FaBars,
  FaSignOutAlt,
} from "react-icons/fa";
import { HiNewspaper, HiXMark } from "react-icons/hi2";

const Sidebar = ({ open, setOpen }) => {

  const navigate = useNavigate()
  

  const toggleSidebar = () => {
  setOpen((prev) => !prev);
};

 const closeSidebar = () => {
  setOpen(false);
};

  const logout = () => {
  localStorage.removeItem("access");
  localStorage.removeItem("refresh");
  localStorage.removeItem("user");

  alert("You have successfully logged out.");
  navigate('/login');
};

  const menu = [
    { name: "Home", icon: <FaHome />, path: "/" },
    { name: "My Blogs", icon: <FaBook />, path: "/my-blogs" },
    { name: "Create your Blog", icon: <FaBook />, path: "/create-blog" },
    { name: "Edit your Blog", icon: <FaBars />, path: "/edit-blog" },
    { name: "Profile", icon: <FaUser />, path: "/profile" },
  ];

  return (
    <>
      {/* Top Header (Fixed at top when sidebar is CLOSED, on ALL screen sizes) */}
      {!open && (
        <div className="fixed top-0 left-0 right-0 h-16 bg-slate-950/80 backdrop-blur-md border-b border-white/5 px-4 flex items-center justify-between z-30 transition-all duration-300">
          <div className="flex items-center gap-3">
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg hover:bg-white/5 text-slate-300 hover:text-white transition-colors duration-200"
            >
              <FaBars size={20} />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <span className="font-bold text-black text-base tracking-tighter">B</span>
              </div>
              <span className="font-bold text-base tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                BlogWriter
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Backdrop (Appears when sidebar is OPEN on mobile) */}
      {open && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden transition-all duration-300"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 w-64 h-screen bg-slate-950 border-r border-white/5 shadow-2xl z-50 flex flex-col transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-white/5 shrink-0 w-full">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/20">
              <span className="font-bold text-black text-base tracking-tighter">B</span>
            </div>
            <h2 className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 truncate text-sm tracking-tight">
              BlogWriter
            </h2>
          </div>

          {/* Close Button inside Sidebar */}
          <button
            type="button"
            onClick={closeSidebar}
            aria-label="Close Sidebar"
            className="shrink-0 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition-all duration-200"
          >
            <HiXMark className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="mt-6 px-3.5 space-y-1.5 flex-1 overflow-y-auto custom-scroll-sidebar">
          {menu.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 border border-transparent ${
                  isActive
                    ? "bg-gradient-to-r from-emerald-500/10 to-teal-500/5 text-emerald-400 border-emerald-500/20 shadow-inner font-semibold"
                    : "hover:bg-white/[0.03] text-slate-400 hover:text-slate-200"
                }`
              }
            >
              <span className="text-base transition-transform duration-200">{item.icon}</span>
              <span className="text-sm tracking-wide">{item.name}</span>
            </NavLink>
          ))}
        </div>

        {/* Logout Section */}
        <div className="border-t border-white/5 p-4 shrink-0 bg-slate-950">
          <button
            type="button"
            onClick={() => {
              closeSidebar();
              logout();
            }}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 active:scale-98 transition-all duration-200 text-sm font-semibold"
          >
            <FaSignOutAlt className="text-base" />
            Logout
          </button>
        </div>
      </aside>

    </>
  );
};

export default Sidebar;