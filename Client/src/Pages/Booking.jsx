import Navbar from "../Components/Navbar"
import Footer from "../Components/Footer"
export default function Booking(){

    return (
    <>
    <Navbar/>
    
    <div className="bg-gray-100 flex items-center justify-center p-10">
    <form className="bg-secdaryColor sm:w-[600px p-8 rounded-lg  left-2 shadow-lg">
      <input className="border-2 border-gray-200 rounded p-2 sm:w-125  w-87.5   " type="name"placeholder="Enter name" />
      <br />
      <br />
      <input className="border-2 border-gray-200 rounded p-2 sm:w-125 w-87.5   " type="Email"placeholder="Enter Email" />
      <br />
      <br />
      <input className="border-2 border-gray-200 rounded p-2  sm:w-125 w-87.5  " type="Phone"placeholder="Phone" />
      <br />
      <br />
      <input className="border-2 border-gray-200 rounded p-2 sm:w-125  w-87.5  " type="Date"placeholder="Date" />
      <br />
      <br />
      <select className="border-2 border-gray-200 rounded  p-2 sm:w-125 w-87.5   flex-1 py-2 px-3 focus:outline-none"
          >
            <option value="10">Select Booking Type</option>
            <option value="1 person">1 person</option>
            <option value="2 person">2 person</option>
            <option value="3 person">3 person</option>
            <option value="4 person">4 person</option>
            <option value="5 person">5 person</option>
            <option value="6 person">6 person</option>
            <option value="7 person">7 person</option>
            <option value="8 person">8 person</option>
            <option value="9 person">9 person</option>
            <option value="10" person>10 person</option>
          </select>
      <br />
      <br />
      <select className="border-2 border-gray-200 rounded  p-2 sm:w-125 w-87.5   flex-1 py-2 px-3 focus:outline-none"
          >
            <option value="">Select tour</option>
            <option value="mogadisho">Mogadhisho</option>
            <option value="Laas Geel">Laas Geel</option>
            <option value="Hargiesa">Hargiesa</option>
            <option value="Buurta sheikh">Buurta sheikh</option>
            <option value="Kismayo">Kismayo</option>
            <option value="Balcad">Balcad</option>
            <option value="Jsacadudiin">Jsacadudiin</option>
            <option value="Adale">Adale</option>
            <option value="Badia">Badia</option>
          </select>
      <br />
      <br />
      <button className=" bg-secondary py-2 px-4 transition duration-150 ease-in-out  rounded delay-150 hover:-translate-y-1 hover:scale-110 ml-32 mt-6 sm:ml-[160px] text-primryColor hover: ">Book Now</button>
    </form>
    </div>
    <Footer/>
    </>
    )
}