import React from "react";
import image from "../assets/lo.png";
import { NavLink } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-14 pb-6 px-6">

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <div className="flex items-center mb-4">
            <img src={image} alt="logo" className="w-14 h-14" />
            <h1 className="text-lg font-bold ml-2">
              Keytoon <span className="text-green-400">Travel</span>
            </h1>
          </div>

          <p className="text-sm text-gray-400 mb-4">
            Discover the world with ease. Book flights, hotels, and tours with Keytoon Travel & Tourism.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 text-xl">
            <FaFacebook className="cursor-pointer hover:text-blue-500" />
            <FaInstagram className="cursor-pointer hover:text-pink-500" />
            <FaTwitter className="cursor-pointer hover:text-sky-400" />
            <FaTiktok className="cursor-pointer hover:text-white" />
          </div>
        </div>

        {/* Links */}
        <div>
          <h2 className="font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2 text-gray-400">
            <NavLink to="/"><li className="cursor-pointer hover:text-secondary ">Home</li></NavLink>
            <NavLink to="/About" ><li className="cursor-pointer hover:text-secondary">About</li> </NavLink>
            <NavLink to="/Destination" ><li className="cursor-pointer hover:text-secondary">Destination</li> </NavLink>
            <NavLink to="/Gellery"><li className="cursor-pointer hover:text-secondary ">Gellery</li></NavLink>
            <NavLink to="/Booking"><li className="cursor-pointer hover:text-secondary ">Booking</li></NavLink>
            <NavLink to="/Contact"> <li className="cursor-pointer hover:text-secondary ">Contact</li></NavLink>
           <NavLink to="/Blog"><li className="cursor-pointer hover:text-secondary">Blog</li></NavLink>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h2 className="font-semibold mb-4">Services</h2>
          <ul className="space-y-2 text-gray-400">
            <li>Flight Booking</li>
            <li>Hotel Reservation</li>
            <li>Tour Packages</li>
            <li>Visa Assistance</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="font-semibold mb-4">Newsletter</h2>
          <p className="text-gray-400 text-sm mb-3">
            Subscribe to get latest travel deals.
          </p>

          <div className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-3 py-2 rounded bg-gray-800 text-white outline-none"
            />
            <button className="bg-green-500 hover:bg-green-600 py-2 rounded">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Keytoon Travel & Tourism. All rights reserved.
      </div>
    </footer>
  );
}