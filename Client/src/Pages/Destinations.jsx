import Footer from "../components/Footer";
import Navbar from "../Components/Navbar";
import { useState, useEffect } from "react";

export default function Destination() {
  const [index1, setIndex1] = useState(0);

  const images = [
    "https://i.pinimg.com/474x/86/48/c5/8648c5ebf082dc5e5905a1a2e4dbb91f.jpg",
    "https://i.pinimg.com/564x/ad/39/a6/ad39a689b5722e8f21bbf209eae9f6de.jpg",
    "https://i.pinimg.com/474x/02/05/c1/0205c1ea839c23a63b74a4d619f6a143.jpg",
    "https://i.pinimg.com/736x/74/87/2c/74872c7dca1c6a9f2b4da2e471cc17cd.jpg",
    "https://i.pinimg.com/474x/05/c3/78/05c37852f58a7e63efdbe14538ae1187.jpg"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex1((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-50">

      <Navbar />

      {/* HERO (NEW PREMIUM BACKGROUND) */}
      <div
        className="h-125 flex items-center justify-center text-center text-white relative bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1528127269322-539801943592')"
        }}
      >
        <div className="absolute inset-0 bg-linear-to-b from-black/70 to-black/40"></div>

        <div className="relative px-4">
          <h1 className="text-5xl font-bold">Explore Somalia & Beyond</h1>
          <p className="mt-4 text-lg text-gray-200">
            Discover beautiful destinations, culture and unforgettable journeys
          </p>

          <button className="mt-6 bg-teal-500 px-6 py-3 rounded-full hover:bg-teal-600 transition">
            Start Exploring
          </button>
        </div>
      </div>

      {/* DESTINATIONS GRID */}
      <h1 className="text-center text-3xl font-bold mt-12">
        Amazing Tourism Spots
      </h1>

      <div className="sm:flex grid justify-center gap-2">
        <div className="sm:w-62.5 w-75  sm:mt-20 ml-10 p-2 rounded-lg drop-shadow-md transform hover:scale-90 duration-75">
            <img className="sm:w-62.5 w-75 h-50" src="https://i.pinimg.com/564x/8d/52/8f/8d528fb1cbfdb2ba8d4850109efcc4ec.jpg"/>
        </div>

        <div className="sm:w-62.5 w-75 sm:ml-0 ml-10 sm:mt-20 p-2 rounded-lg animate-pulse shadow-2xl transform hover:scale-90 duration-75">
            <img className="sm:w-62.5 w-75  h-50" src="https://i.pinimg.com/originals/cd/45/10/cd4510f177e91f7c2d29d046b8a30231.jpg"/>
        </div>

        <div className="sm:w-62.5 w-75  sm:ml-0 ml-10 sm:mt-20 p-2 rounded-lg shadow-2xl transform hover:scale-90 duration-75">
            <img className="sm:w-62.5 w-75   h-50" src="https://i.pinimg.com/736x/b3/1b/f5/b31bf56621454f1405193c7742b085ad.jpg"/>
        </div>

        <div className="sm:w-62.5 w-75  sm:ml-0 ml-10 sm:mt-20 p-2 rounded-lg  shadow-2xl transform hover:scale-90 duration-75">
            <img className="sm:w-62.5 w-75 h-50" src="https://i.pinimg.com/474x/02/05/c1/0205c1ea839c23a63b74a4d619f6a143.jpg"/> 
        </div>
         <div className="sm:w-62.5  sm:ml-0 ml-10 sm:mt-20 p-2 rounded-lg shadow-2xl transform hover:scale-90 duration-75">
            <img className="sm:w-62.5  w-75 h-50" src="https://i.pinimg.com/474x/71/b2/44/71b2449f8185fa2359f64863f4ed5aef.jpg"/> 
        </div>
    </div>

      {/* AUTO SLIDER */}
      <div className="flex justify-center mt-16">
        <div className="w-[90%] sm:w-175">
          <img
            className="w-full h-87.5 object-cover rounded-2xl shadow-2xl transition-all duration-700"
            src={images[index1]}
          />
        </div>
      </div>

      {/* TESTIMONIALS (RESTORED + IMPROVED) */}
      <div className="mt-20 px-10">

        <h1 className="text-3xl font-bold text-center mb-10">
          What Our Travelers Say
        </h1>

        <div className="grid sm:grid-cols-2 gap-8">

          <div className="bg-white p-6 rounded-xl shadow">
            <i className="fa-solid fa-quote-left text-2xl text-teal-500"></i>
            <p className="mt-4 text-gray-600">
              Amazing experience! The trip was well organized and very safe.
            </p>

            <div className="flex items-center gap-3 mt-4">
              <img
                className="w-10 h-10 rounded-full"
                src="https://i.pinimg.com/474x/7a/90/9c/7a909cb879e633d5d5852c668bb5a4c6.jpg"
              />
              <h3 className="font-bold">Maryan Mohamed</h3>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <i className="fa-solid fa-quote-left text-2xl text-teal-500"></i>
            <p className="mt-4 text-gray-600">
              Professional service and beautiful destinations. Highly recommended.
            </p>

            <div className="flex items-center gap-3 mt-4">
              <img
                className="w-10 h-10 rounded-full"
                src="https://i.pinimg.com/474x/ff/9a/8f/ff9a8fdbf411018e730072ecb1a253cc.jpg"
              />
              <h3 className="font-bold">Eng Farax</h3>
            </div>
          </div>

        </div>
      </div>

      {/* FINAL GALLERY (RESTORED + CLEAN DESIGN) */}
      <div className="grid sm:grid-cols-5 gap-2 px-6 mt-20 mb-10">

        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            className="h-32 w-full object-cover rounded-lg hover:scale-105 transition"
          />
        ))}

      </div>

      <Footer />
    </div>
  );
}