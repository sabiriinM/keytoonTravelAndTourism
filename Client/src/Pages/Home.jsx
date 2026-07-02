import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { motion } from "framer-motion";
import { FaPlane, FaMapMarkedAlt } from "react-icons/fa";
import heroImg from "../assets/hero.jpeg"; 
import { Link } from "react-router-dom";
export default function Home() {
  return (
    <>
    <Navbar/>
    <section className="relative w-full h-screen overflow-hidden">

      {/* Background Image */}
      <img
        src={heroImg}
        alt="Travel"
        className="absolute w-full h-full object-cover scale-105"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-6">

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-white text-4xl md:text-6xl font-bold leading-tight"
        >
          Explore The World With <span className="text-green-400">KEYTOON</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-gray-200 mt-4 max-w-2xl text-sm md:text-lg"
        >
          Discover amazing destinations, book flights, hotels, and unforgettable
          experiences all in one place.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="flex gap-4 mt-8"
        >
         <Link to="/Booking"> <button className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full transition">
            <FaPlane /> Book Now
          </button>
          </Link>

          <button className="flex items-center gap-2 border border-white text-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition">
            <FaMapMarkedAlt /> Explore
          </button>
        </motion.div>

        {/* Floating Cards */}
        <div className="absolute bottom-10 flex gap-6 flex-wrap justify-center">

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="bg-white/10 backdrop-blur-md text-white px-6 py-4 rounded-xl"
          >
            🌍 100+ Destinations
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1 }}
            className="bg-white/10 backdrop-blur-md text-white px-6 py-4 rounded-xl"
          >
            ✈️ Cheap Flights
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="bg-white/10 backdrop-blur-md text-white px-6 py-4 rounded-xl"
          >
            🏨 Luxury Hotels
          </motion.div>

        </div>
      </div>
    </section>
    <Footer/>
    </>
  );
}