import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const EditBlog = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const goNextPage = async () => {
    setLoading(true);

    // Wait for 2 seconds
    await new Promise((resolve) => setTimeout(resolve, 2000));

    navigate("/payment");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 p-6 text-center">
      <h1 className="text-2xl font-bold text-gray-800">
        To continue...
      </h1>

      <button
        onClick={goNextPage}
        disabled={loading}
        className="px-5 py-2.5 bg-pink-600 hover:bg-pink-700 disabled:bg-pink-400 text-white font-medium rounded-lg shadow transition-colors duration-200"
      >
        {loading ? "Redirecting..." : "Subscribe"}
      </button>
    </div>
  );
};

export default EditBlog;