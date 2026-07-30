import React, { useEffect } from 'react'
import { Link } from 'react-router-dom';
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";

const Header = () => {

  
  const navigate = useNavigate();

  async function handleClick(){
    const accessToken = localStorage.getItem("access")
    const refreshToken = localStorage.getItem("refresh")

    try{

      console.log("Access:", accessToken);
      console.log("Refresh:", refreshToken);

        const response  = await axios.post("http://127.0.0.1:8000/logout/",
          {
            refresh:refreshToken,
          },
          {
            headers:{
              Authorization:`Bearer ${accessToken}`,
            },
          }
        );

        alert("logout Successfully");
        console.log(response.data)
        localStorage.removeItem("refresh")
        localStorage.removeItem("access")
        localStorage.removeItem("username")
        navigate("/login");
    }
    catch(error){
        console.log(error.response?.data || error);
    }
  };

  return (
    <div className="bg-blue-300 px-6 py-3 flex items-center justify-between">

  {/* Left */}
  <div className="flex items-center gap-4">
    <img
      src="https://cdn-icons-png.flaticon.com/128/2297/2297872.png"
      alt="Logo"
      className="w-10 h-10 rounded-full"
    />

    <TextField
      label="Search"
      variant="outlined"
      size="small"
      sx={{
        width: 250,
        ml:16,
      }}
    />
  </div>

  {/* Right */}
  <div className="flex items-center gap-6">
    <Link to="/">Home</Link>

    <Link to="/contact">Contact</Link>

    <Button
      variant="outlined"
      color="error"
      onClick={handleClick}
    >
      Logout
    </Button>
  </div>

</div>

  )
}

export default Header