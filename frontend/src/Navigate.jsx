import React from 'react'
import {Route,Routes} from "react-router-dom"
import App from './App'
import Register from './Register'
import Home from './Home'
import Login from './Login'
import Contact from './Contact'
const Navigate = () => {

  return (

    <Routes>
        <Route path = '/' element = {<Home />}/>
        <Route path = '/register' element = {<Register />}/>
        <Route path = '/login' element = {<Login />}/>
        <Route path = '/contact' element = {<Contact />} />
    </Routes>

  )
}

export default Navigate