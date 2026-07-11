import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";




const Content = () => {
  const [storeData, setStoreData] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {

    const token = localStorage.getItem("access");
    axios.get("http://127.0.0.1:8000/", {
    headers: {
        Authorization: `Bearer ${token}`
    }
})
.then(res => {
    setStoreData(res.data);
})
.catch(err => {
    console.log(err);
});
  }, []);

  return (
    <>

      {/* Cards */}
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {storeData.map((item) => (
          <div
            key={item.id}
            className="border rounded-lg shadow-md p-6 bg-white hover:shadow-xl transition duration-300"
          >
            <h2 className="font-[Poppins] text-3xl font-bold">
              {item.title}
            </h2>

            <p className="font-[Inter] text-gray-600 mt-2">
              {item.subtitle}
            </p>

            <p className="font-[Merriweather] leading-7 mt-5">
              {item.content.substring(0, 250)}
              {item.content.length > 250 && "..."}
            </p>

            <button
              onClick={() => setSelectedPost(item)}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md transition"

            >
              View More
            </button>

          </div>
          

          
        ))}
      </div>

      {/* Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto relative p-8">
            {/* Close Button */}
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 text-3xl text-gray-500 hover:text-red-500"
            >
              &times;
            </button>

            <p>
              To view more.Please login
            </p>
              <button><Link to = "/login">Login</Link></button>
          </div>
        </div>
      )}
    </>
  );
};

export default Content;