import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";



const Content = () => {
  const [storeData, setStoreData] = useState([]);
  const [storeDataBlog,setStoreDataBlog] = useState([])

  const navigate = useNavigate()

  useEffect(() => {

    const token = localStorage.getItem("access");
    axios.get("http://127.0.0.1:8000/", {
    headers: {
        Authorization: `Bearer ${token}`
    }
})
.then(res => {
    console.log(res.data);
    setStoreData(res.data);
})
.catch(err => {
    console.log(err);
});
  }, []);

  return (
    <>

      {/* Cards */}
      <div className="container mx-auto px-4 py-8 flex flex-col gap-6">
        {storeData.map((item) => (
          <div
            key={item.id}
            className="border rounded-lg shadow-md p-6 bg-white hover:shadow-xl transition duration-300 w-screen"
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
              onClick={() => navigate(`/blog/${item.id}`)}
              className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-md transition"

            >
              View More
            </button>

          </div>
          
          
        ))}
      </div>

    
    </>
  );
};

export default Content;