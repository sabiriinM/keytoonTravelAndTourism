import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
// import axios from "axios"
// import { useNavigate } from 'react-router-dom';
// import { useState } from 'react';
const AdminLogin = () => {

//     const [Username, setUserName] = useState("")
//    const [password, setPassword] = useState("")

//    const navigate = useNavigate()

//    const handleLogin = (event)=>{
   
//     event.preventDefault()

//     axios.post("http://localhost:1000/Admin/create", {
//       "userName": Username,
//       "Password":password
//     }).then((response)=>{
//       if(response){
//         alert("login successfully")
//         navigate("/Dashboard")
//       }
//       else{
//         alert("username or passwerd incorrect")
//       }
//     })
//    }


  return (
    <>
    <Navbar/>
    <div className='flex justify-center p-15 bg-primary items-center '>
      <div className="bg-secondary text-white p-10 rounded-lg shadow-2xl w-full max-w-sm relative">
      
        <h2 className="text-4xl font-bold mb-8 text-center text-white">Admin Login</h2>
        
        <input type="text" placeholder="Username" className="bg-white p-3 mb-4 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-primary placeholder-gray-500 transition duration-300"/>
        
        <input type="password" placeholder="Password" className="bg-white p-3 mb-6 w-full rounded-lg focus:outline-none focus:ring-2 focus:ring-primary placeholder-gray-500 transition duration-300"/>
          <button className="hover:bg-primary bg-white text-secondary hover:text-white font-bold py-3 px-6 rounded-lg w-full transition duration-300 shadow-lg">Login</button>
      </div>
      </div>
    <Footer/>
    </>
  );
};

export default AdminLogin;
