import React,{useContext, useState} from "react";
import { Link,useNavigate } from "react-router-dom";
import axios from "axios";
import GoogleLoginButton from "./GoogleLoginButton";
const Login = () => {


  const navigate = useNavigate()



  const [formData,setFormData] = useState({
    'username':'',
    'password':''
  })

 const handleSubmit = async (event) => {
    event.preventDefault()

    try{
      const response = await axios.post(
    "http://127.0.0.1:8000/login/",
    formData
);

localStorage.setItem("access", response.data.access);
localStorage.setItem("refresh", response.data.refresh);
localStorage.setItem("username", formData.username);

console.log(response.data);
alert("Login Successful");
navigate("/")


    }

  catch(error){
    console.log("Error:", error.response?.data || error)
    alert("Login unsuccessful")
      
    setFormData({
      username: "",
      password: "",
    });
    
  }




  }


const handleChange = (event) => {
  const { name, value } = event.target;

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));
};


  return (
    <div className="min-h-screen bg-black flex justify-center items-center px-6"
    style={{
    backgroundImage:
      'url("https://transparenttextures.com/patterns/black-thread-light.png")',
  }}>
    
    
      <div className="flex w-[1100px] h-[650px] rounded-[32px] overflow-hidden shadow-2xl border border-white/10">

      
        <div className="w-[420px] bg-gradient-to-br from-purple-700 via-purple-800 to-purple-950 flex flex-col justify-center items-center p-10">
          <h1 className="text-white text-4xl font-bold font-[Poppins] text-center leading-tight">
           Please
            <br />
            Log in
          </h1>

          <p className="text-gray-200 text-center mt-6 leading-7">
            Join our platform and Login your account to access all features.
            Start your journey with us today.
          </p>
        </div>

    
        <div className="flex-1 bg-[#0F0F0F] px-12 py-12 flex flex-col justify-center">
          <h2 className="text-white text-4xl font-bold font-[Poppins]">
            Log in
          </h2>

          <p className="text-gray-400 mt-2">
            Please fill in the details below.
          </p>

         <div>

            <h1>Login</h1>

            <GoogleLoginButton/>

        </div>
          <form className="mt-10 space-y-6" onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Username"
              className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
              name = 'username'
              onChange={handleChange}
              value = {formData.username}
            />


            <input
              type="password"
              placeholder="Password"
              className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300"
              name = 'password'
              onChange={handleChange}
              value = {formData.password}
            />


            <button
              type="submit"
              className="w-full bg-purple-700 hover:bg-purple-600 text-white font-semibold py-4 rounded-xl transition-all duration-300 cursor-pointer"
            >
              Create Account
            </button>
          </form>

         
         
          <div className="flex items-center my-8">
            <div className="flex-1 h-px bg-gray-700"></div>
            <span className="px-4 text-gray-500 text-sm">OR</span>
            <div className="flex-1 h-px bg-gray-700"></div>
          </div>

          
          
          <p className="text-center text-gray-400">
            Have you created an account?
            <span className="text-purple-400 hover:text-purple-300 cursor-pointer ml-2 font-medium">
              <Link to="/Register">Signup</Link>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;