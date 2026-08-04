import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-600 via-teal-500 to-cyan-600 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-white mb-6">
          Welcome to BlogWriter
        </h1>

        <button className="bg-white text-black px-6 py-3 rounded-lg hover:bg-gray-200 transition duration-300">
          Explore Now
        </button>
      </div>
    </div>
  );
};

export default HomePage;