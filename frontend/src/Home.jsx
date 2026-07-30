import { useState, useEffect,useContext } from "react";
import Button from "@mui/material/Button";

import "./App.css";
import Header from "./Header";
import Content from "./Content";
import Navigate from "./Navigate";


function Home() {
  

const username = localStorage.getItem("username")

  return (
    <div className="">
    <Header />
    {username ? <p className="bg-blue-500 text-white p-3 transition delay-150 duration-300 ease-in-out hover:scale-110 hover:bg-indigo-500">Welcome {username} </p>:<p className="text-blue-500 p-4">Hi here are some blogs.</p>}
    <Content />
    <Button 
    className="m-4"
    variant="outlined"
    sx={{ m: 4 }}
    >Create a blog</Button>
    </div>
  );
}

export default Home;