import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ViewBlogs = () => {
  const navigate = useNavigate();

  const [storeData, setStoreData] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("access");

    axios
      .get("http://127.0.0.1:8000/view_user/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        console.log(res.data);
        setStoreData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <>
      <h1 className="m-6 font-bold text-2xl text-blue-700">
        Here are your Blogs
      </h1>

      <div className="container mx-auto px-4 py-8 flex flex-col gap-6">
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

export default ViewBlogs;