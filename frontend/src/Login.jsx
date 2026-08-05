import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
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
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4 py-12 overflow-hidden">
      {/* Dynamic Radial Ambient Lights (matches BlogDetail) */}
      <div className="absolute top-1/4 left-1/4 w-[550px] h-[550px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[550px] h-[550px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Glassmorphism Container */}
      <div className="relative z-10 flex flex-col md:flex-row max-w-4xl w-full rounded-3xl backdrop-blur-md bg-white/[0.02] border border-white/5 shadow-2xl overflow-hidden">
        
        {/* Left Side Branding / Welcome Panel */}
        <div className="md:w-[380px] bg-gradient-to-br from-emerald-950/40 via-slate-900/60 to-cyan-950/40 p-8 md:p-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/5">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-8">
              <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
            </div>

            <span className="text-xs font-bold text-teal-400/90 font-mono uppercase tracking-wider block mb-2">
              Welcome Back
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Log in to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                BlogWriter
              </span>
            </h1>

            <p className="text-slate-400 mt-4 text-sm leading-relaxed">
              Access your personal publisher dashboard, draft new articles, and manage your community.
            </p>
          </div>

          <div className="pt-8 border-t border-white/5 mt-8 md:mt-0">
            <p className="text-xs text-slate-500 font-mono">
              BlogWriter Publisher Network
            </p>
          </div>
        </div>

        {/* Right Side Form Panel */}
        <div className="flex-1 p-8 sm:p-10 flex flex-col justify-center">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Sign In
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Please enter your account details below.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2 font-mono">
                Username
              </label>
              <input
                type="text"
                placeholder="Enter your username"
                className="w-full px-4 py-3.5 bg-white/[0.03] border border-white/10 rounded-xl text-slate-100 placeholder-slate-500 outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all text-sm"
                name="username"
                onChange={handleChange}
                value={formData.username}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-2 font-mono">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3.5 bg-white/[0.03] border border-white/10 rounded-xl text-slate-100 placeholder-slate-500 outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all text-sm"
                name="password"
                onChange={handleChange}
                value={formData.password}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-emerald-500/10 cursor-pointer text-sm"
            >
              Log In
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 h-px bg-white/5"></div>
            <span className="px-4 text-slate-500 text-xs font-mono uppercase tracking-wider">
              OR
            </span>
            <div className="flex-1 h-px bg-white/5"></div>
          </div>

          {/* Google OAuth Component */}
          <div className="">
            <GoogleLoginButton />
          </div>

          {/* Registration Redirect */}
          <p className="text-center text-slate-400 mt-8 text-sm">
            Don't have an account?{" "}
            <Link
              to="/Register"
              className="text-teal-400 hover:text-teal-300 font-semibold transition-colors duration-200"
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