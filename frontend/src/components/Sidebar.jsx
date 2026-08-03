import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUser,
  FaBook,
  FaBars,
  FaSignOutAlt,
} from "react-icons/fa";
import { HiNewspaper, HiXMark } from "react-icons/hi2";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const toggleSidebar = () => setIsOpen((prev) => !prev);

  const closeSidebar = () => {
    setIsOpen(false);
  };

  const logout = () => {
    console.log("Logout");
  };

  const menu = [
    { name: "Home", icon: <FaHome />, path: "/" },
    { name: "My Blogs", icon: <FaBook />, path: "/my-blogs" },
    { name:"Create your Blog",icon: <FaBook />,path:"/create-blog"},
    { name:"Edit your Blog",icon: <FaBars />,path:"/edit-blog"},
    { name: "Profile", icon: <FaUser />, path: "/profile" },

  ];

  return (
    <>
      {/* Top Header (Fixed at top when sidebar is CLOSED, on ALL screen sizes) */}
      {!isOpen && (
        <div className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 px-4 flex items-center gap-3 z-30">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-100 text-slate-700"
          >
            <FaBars size={22} />
          </button>
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 text-white p-2 rounded-xl">
              <HiNewspaper size={20} />
            </div>
            <h2 className="font-bold text-base text-slate-900">Blog Writer</h2>
          </div>
        </div>
      )}

      {/* Backdrop (Appears when sidebar is OPEN on mobile) */}
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container - isOpen now controls visibility on ALL screen sizes */}
      <aside
        className={`fixed top-0 left-0 w-64 h-screen bg-white border-r border-slate-200 shadow-xl z-50 flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Top Bar Header (Always rendered inside sidebar) */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 shrink-0 w-full">
          <div className="flex items-center gap-2 min-w-0">
            <div className="bg-blue-600 text-white p-2 rounded-xl shrink-0">
              <HiNewspaper size={18} />
            </div>
            <h2 className="font-bold text-slate-900 truncate text-sm">
              Blog Writer
            </h2>
          </div>

          {/* Close Button inside Sidebar (now visible on ALL screen sizes) */}
          <button
            type="button"
            onClick={closeSidebar}
            aria-label="Close Sidebar"
            className="shrink-0 p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition"
          >
            <HiXMark className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation */}
        <div className="mt-5 px-3 space-y-2 flex-1 overflow-y-auto">
          {menu.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  isActive
                    ? "bg-blue-100 text-blue-600 font-medium"
                    : "hover:bg-gray-100 text-gray-700"
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </div>

        {/* Logout */}
        <div className="border-t border-slate-200 p-4 shrink-0">
          <button
            type="button"
            onClick={() => {
              closeSidebar();
              logout();
            }}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-red-600 hover:bg-red-50 transition"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;