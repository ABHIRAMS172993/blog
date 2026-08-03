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
    <Content />
    
    </div>
  );
}

export default Home;