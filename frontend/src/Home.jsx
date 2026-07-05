import { useState, useEffect } from "react";
import Button from "@mui/material/Button";

import "./App.css";
import Header from "./Header";
import Content from "./Content";
import Navigate from "./Navigate";

function Home() {
  

  return (
    <div className="">
    <Header />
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