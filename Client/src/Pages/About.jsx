import Footer from "../components/Footer";
import Navbar from "../Components/Navbar";
export default function About() {
  return (
    <div className="bg-gray-50 min-h-screen">

      <Navbar />

      {/* HERO SECTION */}
      <div className="relative h-100 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')"
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative text-center text-white px-4">
          <h1 className="text-5xl font-bold">About Us</h1>
          <p className="mt-3 text-lg">
            Your trusted partner for travel and tourism experiences
          </p>
        </div>
      </div>

      {/* ABOUT CONTENT */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Who We Are
          </h2>

          <p className="text-gray-600 leading-relaxed mb-4">
            Keytoon Travel & Tourism is a modern travel agency dedicated to
            providing unforgettable journeys across Somalia and beyond.
            We specialize in tours, hotel bookings, flight arrangements,
            and personalized travel experiences.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Our mission is to make travel simple, affordable, and enjoyable
            for everyone. We focus on trust, safety, and customer satisfaction.
          </p>

          <button className="mt-6 bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition">
            Explore Destinations
          </button>
        </div>

        <div>
          <img
            className="rounded-2xl shadow-xl"
            src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff"
            alt="travel"
          />
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <div>
            <h1 className="text-4xl font-bold text-teal-600">500+</h1>
            <p className="text-gray-600">Happy Clients</p>
          </div>

          <div>
            <h1 className="text-4xl font-bold text-teal-600">120+</h1>
            <p className="text-gray-600">Destinations</p>
          </div>

          <div>
            <h1 className="text-4xl font-bold text-teal-600">50+</h1>
            <p className="text-gray-600">Hotels Partnered</p>
          </div>

          <div>
            <h1 className="text-4xl font-bold text-teal-600">5 Years</h1>
            <p className="text-gray-600">Experience</p>
          </div>

        </div>
      </div>

      {/* TEAM SECTION */}
      <div className="max-w-6xl mx-auto px-6 py-16">

        <h2 className="text-3xl font-bold text-center mb-10">
          Meet Our Team
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white shadow-lg rounded-xl p-6 text-center">
            <img
              className="w-24 h-24 mx-auto rounded-full object-cover"
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="team"
            />
            <h3 className="mt-4 font-bold">Travel Manager</h3>
            <p className="text-gray-500">Tour Planning Expert</p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 text-center">
            <img
              className="w-24 h-24 mx-auto rounded-full object-cover"
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="team"
            />
            <h3 className="mt-4 font-bold">Travel Manager</h3>
            <p className="text-gray-500">Tour Planning Expert</p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 text-center">
            <img
              className="w-24 h-24 mx-auto rounded-full object-cover"
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="team"
            />
            <h3 className="mt-4 font-bold">Customer Support</h3>
            <p className="text-gray-500">24/7 Assistance</p>
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 text-center">
            <img
              className="w-24 h-24 mx-auto rounded-full object-cover"
              src="https://randomuser.me/api/portraits/men/85.jpg"
              alt="team"
            />
            <h3 className="mt-4 font-bold">Tour Guide</h3>
            <p className="text-gray-500">Local Experience Guide</p>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
}
