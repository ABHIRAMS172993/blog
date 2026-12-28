import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { UserPlus, ArrowLeft } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formData.password !== formData.confirm_password) {
      setErrorMsg("Passwords do not match");
      return;
    }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/register/`,
        formData
      );

      console.log("Success:", response.data);
      alert("Registration Successful");
      navigate("/login");
    } catch (error) {
      console.error("Error:", error.response?.data || error);
      setErrorMsg(
        error.response?.data?.error ||
          error.response?.data?.detail ||
          "Registration failed. Please check your details."
      );
    }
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
              <UserPlus className="w-5 h-5 text-[#2F5E4E]" />
            </div>

            <span className="text-xs font-semibold text-[#2F5E4E] uppercase tracking-[0.16em] block mb-2">
              Join Our Platform
            </span>
            <h1 className="font-serif text-3xl md:text-4xl font-medium text-[#1C1917] tracking-tight leading-tight">
              Create an <br />
              <span className="italic text-[#2F5E4E]">Account</span>
            </h1>

            <p className="text-[#57534E] mt-4 text-sm leading-relaxed">
              Start sharing your thoughts, publish blogs, and connect with
              readers across the network.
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
              Sign Up
            </h2>
            <p className="text-[#57534E] text-sm mt-1">
              Please enter your details to register.
            </p>
          </div>

          {errorMsg && (
            <div className="mb-5 p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs font-medium">
              {errorMsg}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-semibold text-[#57534E] uppercase tracking-wider mb-1.5">
                Username
              </label>
              <input
                type="text"
                placeholder="Choose a username"
                className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#D6D3CD] rounded-xl text-[#1C1917] placeholder-[#A8A29E] outline-none focus:border-[#2F5E4E] focus:ring-2 focus:ring-[#2F5E4E]/15 transition-all text-sm"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#57534E] uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#D6D3CD] rounded-xl text-[#1C1917] placeholder-[#A8A29E] outline-none focus:border-[#2F5E4E] focus:ring-2 focus:ring-[#2F5E4E]/15 transition-all text-sm"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#57534E] uppercase tracking-wider mb-1.5">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#D6D3CD] rounded-xl text-[#1C1917] placeholder-[#A8A29E] outline-none focus:border-[#2F5E4E] focus:ring-2 focus:ring-[#2F5E4E]/15 transition-all text-sm"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#57534E] uppercase tracking-wider mb-1.5">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#D6D3CD] rounded-xl text-[#1C1917] placeholder-[#A8A29E] outline-none focus:border-[#2F5E4E] focus:ring-2 focus:ring-[#2F5E4E]/15 transition-all text-sm"
                name="confirm_password"
                value={formData.confirm_password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#2F5E4E] hover:bg-[#244A3D] text-[#FAF8F5] font-medium py-3.5 rounded-xl transition-all duration-200 shadow-sm cursor-pointer text-sm mt-2"
            >
              Create Account
            </button>
          </form>

          {/* Login Redirect */}
          <p className="text-center text-[#57534E] mt-6 text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#2F5E4E] hover:text-[#244A3D] font-semibold transition-colors duration-200"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
