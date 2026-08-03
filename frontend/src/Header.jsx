import React, { useState } from "react";
import { HiMenu } from "react-icons/hi";
import Sidebar from "./components/Sidebar";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 w-full h-16 bg-blue-600 flex items-center px-4 shadow-md z-50">
        <button
          onClick={() => setOpen(true)}
          className="text-white hover:text-gray-200 transition"
        >
          <HiMenu size={26} />
        </button>

        <h1 className="ml-4 text-xl font-bold text-white">
          Blog Writer
        </h1>
      </header>

      {/* Sidebar */}
      {open && <Sidebar />}

      {/* Push page content below fixed header */}
      <div className="h-16"></div>
    </>
  );
};

export default Header;