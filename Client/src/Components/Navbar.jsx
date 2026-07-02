import React, { useState } from "react";
import image from "../assets/logok.png";
import { FaBars, FaTimes, FaUser, FaMoon } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="w-full h-16 bg-gray-100 shadow-2xl flex items-center justify-between px-4 relative">

      {/* Logo */}
      <div className="flex items-center">
        <img src={image} alt="logo" className="w-16 h-16" />
        <h1 className="text-xs font-serif ml-2 text-secondary">
          Keytoon <span className="text-primary">Travel & Tourism</span>
        </h1>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-6 font-serif">
       <NavLink to="/"><li className="cursor-pointer hover:text-secondary text-primary">Home</li></NavLink>
       <NavLink to="/About" ><li className="cursor-pointer hover:text-secondary text-primary">About</li> </NavLink>
       <NavLink to="/Destination" ><li className="cursor-pointer hover:text-secondary text-primary">Destination</li> </NavLink>
       <NavLink to="/Gellery"><li className="cursor-pointer hover:text-secondary text-primary">Gellery</li></NavLink>
      <NavLink to="/Booking"><li className="cursor-pointer hover:text-secondary text-primary">Booking</li></NavLink>
       <NavLink to="/Contact"> <li className="cursor-pointer hover:text-secondary text-primary">Contact</li></NavLink>
      <NavLink to="/Blog"><li className="cursor-pointer hover:text-secondary text-primary">Blog</li></NavLink>
      </ul>

      {/* Button */}
      <NavLink to="/Admin"><button className="hidden md:block bg-primary hover:bg-secondary text-xl text-white px-3 py-1 rounded">
      <FaUser/>
      </button>
      </NavLink>

      {/* Mobile Icon */}
      <FaBars
        onClick={toggleMenu}
        className="md:hidden text-2xl cursor-pointer"
      />

      {/* Overlay */}
      <div
        onClick={toggleMenu}
        className={`fixed inset-0 bg-black/40 transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Right Slide Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white shadow-xl z-50 transform transition-transform duration-300 md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="font-bold text-primary">Menu</h2>
          <FaTimes
            onClick={toggleMenu}
            className="text-xl cursor-pointer"
          />
        </div>

        {/* Links */}
        <ul className="flex flex-col gap-5 p-5">
         <NavLink to="/"><li className="cursor-pointer hover:text-secondary text-primary">Home</li></NavLink>
         <NavLink to="/About" ><li className="cursor-pointer hover:text-secondary text-primary">About</li> </NavLink>
         <NavLink to="/Destination" ><li className="cursor-pointer hover:text-secondary text-primary">Destination</li> </NavLink>
         <NavLink to="/Gellery"><li className="cursor-pointer hover:text-secondary text-primary">Gellery</li></NavLink>
         <NavLink to="/Booking"><li className="cursor-pointer hover:text-secondary text-primary">Booking</li></NavLink>
         <NavLink to="/Contact"> <li className="cursor-pointer hover:text-secondary text-primary">Contact</li></NavLink>
         <NavLink to="/Blog"><li className="cursor-pointer hover:text-secondary text-primary">Blog</li></NavLink>
        </ul>

        <NavLink to="/Admin"><button className="hidden md:block bg-primary hover:bg-secondary text-xl text-white px-3 py-1 rounded">
          <FaUser/>
         </button>
      </NavLink>
      </div>
    </div>
  );
}