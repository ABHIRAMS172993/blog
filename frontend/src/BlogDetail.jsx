import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const BlogDetail = () => {
  const { id } = useParams();

  const [blogData, setBlogData] = useState(null);

  useEffect(() => {
    const blogDetail = async () => {
      const token = localStorage.getItem("access");

      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/blog/${id}/`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setBlogData(res.data);
        console.log(res.data)
      } catch (err) {
        console.error(err);
      }
    };

    blogDetail();
  }, [id]);

  if (!blogData) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1 className="font-bold text-shadow-mauve-900 text-5xl m-4">{blogData.title}</h1>
      <h3 className="text-gray-600 text-2xl m-4 px-2">{blogData.subtitle}</h3>
      <h5 className="px-6">Written by{" "}{blogData.first_name? `${blogData.first_name} ${blogData.last_name}`: blogData.username}</h5>
      <img src={`${import.meta.env.VITE_API_URL}/${blogData.image}`} alt={blogData.title} 
      className="w-screen px-6 pt-1 h-fit"/>
      <p className="text-base font-serif p-6 tracking-wide leading-normal">{blogData.content}</p>

    </div>
  );
};

export default BlogDetail;