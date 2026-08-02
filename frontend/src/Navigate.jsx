import React from 'react'
import {Route,Routes} from "react-router-dom"
import App from './App'
import Register from './Register'
import Home from './Home'
import Login from './Login'
import Contact from './Contact'
import BlogDetail from './BlogDetail'
import Profile from './Profile'
import CreateBlog from './CreateBlog'

const Navigate = () => {

  return (

    <Routes>
        <Route path = '/' element = {<Home />}/>
        <Route path = '/register' element = {<Register />}/>
        <Route path = '/login' element = {<Login />}/>
        <Route path = '/contact' element = {<Contact />} />
        <Route path = '/blog/:id' element = {<BlogDetail />} ></Route>
        <Route path= '/profile' element = {<Profile />} />,
        <Route path = '/create-blog' element = {<CreateBlog/>} />,
    </Routes>

  )
}

export default Navigate