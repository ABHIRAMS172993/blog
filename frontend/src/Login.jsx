import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { LogIn, ArrowLeft } from "lucide-react";
import GoogleLoginButton from "./GoogleLoginButton";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/login/`,
        formData
      );

      localStorage.setItem("access", response.data.access);
      localStorage.setItem("refresh", response.data.refresh);
      localStorage.setItem("username", formData.username);

      console.log(response.data);
      alert("Login Successful");
      navigate("/home");
    } catch (error) {
      console.log("Error:", error.response?.data || error);
      alert("Login unsuccessful. Please check your credentials.");

      setFormData({
        username: "",
        password: "",
      });
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="relative min-h-screen bg-[#FAF8F5] text-[#1C1917] flex items-center justify-center px-4 py-12 overflow-hidden selection:bg-[#2F5E4E]/15">
      {/* Subtle Warm Background Accents */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-[30rem] h-[30rem] rounded-full bg-[#2F5E4E]/10 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-[30rem] h-[30rem] rounded-full bg-[#D4A373]/18 blur-[120px]" />

      {/* Main Card Container */}
      <div className="relative z-10 flex flex-col md:flex-row max-w-4xl w-full rounded-3xl bg-white/85 backdrop-blur-md border border-[#E7E5E4] shadow-xl shadow-[#1C1917]/5 overflow-hidden">
        {/* Left Side Branding Panel */}
        <div className="md:w-[370px] bg-[#F3EFEA]/90 p-8 md:p-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E7E5E4]">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] transition-colors mb-8"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to home</span>
            </Link>

            <div className="w-11 h-11 rounded-2xl bg-[#2F5E4E]/10 border border-[#2F5E4E]/20 flex items-center justify-center mb-7">
              <LogIn className="w-5 h-5 text-[#2F5E4E]" />
            </div>

            <span className="text-xs font-semibold text-[#2F5E4E] uppercase tracking-[0.16em] block mb-2">
              Welcome Back
            </span>
            <h1 className="font-serif text-3xl md:text-4xl font-medium text-[#1C1917] tracking-tight leading-tight">
              Log in to <br />
              <span className="italic text-[#2F5E4E]">BlogWriter</span>
            </h1>

            <p className="text-[#57534E] mt-4 text-sm leading-relaxed">
              Access your personal publisher dashboard, draft new articles, and
              manage your community.
            </p>
          </div>

          <div className="pt-8 border-t border-[#E7E5E4] mt-8 md:mt-0">
            <p className="text-xs text-[#8C857B] font-medium">
              BlogWriter Publisher Network
            </p>
          </div>
        </div>

        {/* Right Side Form Panel */}
        <div className="flex-1 p-8 sm:p-10 flex flex-col justify-center bg-white/70">
          <div className="mb-6">
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917] tracking-tight">
              Sign In
            </h2>
            <p className="text-[#57534E] text-sm mt-1">
              Please enter your account details below.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-semibold text-[#57534E] uppercase tracking-wider mb-2">
                Username
              </label>
              <input
                type="text"
                placeholder="Enter your username"
                className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#D6D3CD] rounded-xl text-[#1C1917] placeholder-[#A8A29E] outline-none focus:border-[#2F5E4E] focus:ring-2 focus:ring-[#2F5E4E]/15 transition-all text-sm"
                name="username"
                onChange={handleChange}
                value={formData.username}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#57534E] uppercase tracking-wider mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#D6D3CD] rounded-xl text-[#1C1917] placeholder-[#A8A29E] outline-none focus:border-[#2F5E4E] focus:ring-2 focus:ring-[#2F5E4E]/15 transition-all text-sm"
                name="password"
                onChange={handleChange}
                value={formData.password}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#2F5E4E] hover:bg-[#244A3D] text-[#FAF8F5] font-medium py-3.5 rounded-xl transition-all duration-200 shadow-sm cursor-pointer text-sm"
            >
              Log In
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-[#E7E5E4]" />
            <span className="px-4 text-[#8C857B] text-xs font-medium uppercase tracking-wider">
              OR
            </span>
            <div className="flex-1 h-px bg-[#E7E5E4]" />
          </div>

          {/* Google OAuth Component */}
          <div>
            <GoogleLoginButton />
          </div>

          {/* Registration Redirect */}
          <p className="text-center text-[#57534E] mt-8 text-sm">
            Don't have an account?{" "}
            <Link
              to="/Register"
              className="text-[#2F5E4E] hover:text-[#244A3D] font-semibold transition-colors duration-200"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
