import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import axios from 'axios'
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import { HiMenu } from "react-icons/hi";
import Sidebar from './components/Sidebar';

const Header = () => {


  const [open,setOpen] = useState(false)
  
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

    <HiMenu size={30} color="white" onClick={()=>setOpen(!open)}/>

   { open && <Sidebar />}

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