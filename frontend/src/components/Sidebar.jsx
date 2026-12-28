import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUser,
  FaBook,
  FaBars,
  FaSignOutAlt,
} from "react-icons/fa";
import { HiXMark } from "react-icons/hi2";

const Sidebar = ({ open, setOpen }) => {
  const navigate = useNavigate();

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
    navigate("/login");
  };

  const menu = [
    { name: "Home", icon: <FaHome />, path: "/home" },
    { name: "My Blogs", icon: <FaBook />, path: "/my-blogs" },
    { name: "Create your Blog", icon: <FaBook />, path: "/create-blog" },
    { name: "Edit your Blog", icon: <FaBars />, path: "/edit-blog" },
    { name: "Profile", icon: <FaUser />, path: "/profile" },
  ];

  return (
    <>
      {/* Top Header when sidebar is closed */}
      {!open && (
        <div className="fixed top-0 left-0 right-0 h-16 bg-[#FAF8F5]/85 backdrop-blur-md border-b border-[#E7E5E4] px-4 flex items-center justify-between z-30 transition-all duration-300">
          <div className="flex items-center gap-3">
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg hover:bg-[#1C1917]/5 text-[#57534E] hover:text-[#1C1917] transition-colors duration-200 cursor-pointer"
              aria-label="Toggle Sidebar"
            >
              <FaBars size={18} />
            </button>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2F5E4E]" />
              <span className="font-serif font-semibold text-base tracking-tight text-[#1C1917]">
                BlogWriter
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {open && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-[#1C1917]/25 backdrop-blur-xs z-40 transition-all duration-300"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 w-64 h-screen bg-[#FAF8F5] border-r border-[#E7E5E4] shadow-xl shadow-[#1C1917]/10 z-50 flex flex-col transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-[#E7E5E4] shrink-0 w-full">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2F5E4E] shrink-0" />
            <h2 className="font-serif font-semibold text-[#1C1917] truncate text-base tracking-tight">
              BlogWriter
            </h2>
          </div>

          <button
            type="button"
            onClick={closeSidebar}
            aria-label="Close Sidebar"
            className="shrink-0 p-1.5 rounded-lg hover:bg-[#1C1917]/5 text-[#57534E] hover:text-[#1C1917] flex items-center justify-center transition-colors duration-200 cursor-pointer"
          >
            <HiXMark className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="mt-5 px-3.5 space-y-1 flex-1 overflow-y-auto custom-scroll-sidebar">
          {menu.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 border ${
                  isActive
                    ? "bg-[#2F5E4E]/10 text-[#2F5E4E] border-[#2F5E4E]/20 font-semibold"
                    : "border-transparent hover:bg-[#F3EFEA] text-[#57534E] hover:text-[#1C1917]"
                }`
              }
            >
              <span className="text-sm">{item.icon}</span>
              <span className="text-sm">{item.name}</span>
            </NavLink>
          ))}
        </div>

        {/* Logout Section */}
        <div className="border-t border-[#E7E5E4] p-4 shrink-0 bg-[#FAF8F5]">
          <button
            type="button"
            onClick={() => {
              closeSidebar();
              logout();
            }}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-rose-700 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-all duration-200 text-sm font-medium cursor-pointer"
          >
            <FaSignOutAlt className="text-sm" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
