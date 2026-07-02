import React from 'react'
import {Routes,Route}from "react-router-dom"
import Home from '../Pages/Home'
import About from '../Pages/About'
import Destination from '../Pages/Destinations'
import Contact from '../Pages/Contact'
import Booking from '../Pages/Booking'
import AdminLogin from '../Security/AdminLogin'

export default function AppRouter() {
  return (
    <div>

        <Routes>
         <Route path="/"element={<Home/>}/> 
         <Route path="/About"element={<About/>}/> 
         <Route path="/Destination"element={<Destination/>}/> 
         <Route path="/Contact"element={<Contact/>}/> 
         <Route path="/Booking" element={<Booking/>}/>
         <Route path="/Admin" element= {<AdminLogin/>}/>
        </Routes>
    </div>
  )
}
