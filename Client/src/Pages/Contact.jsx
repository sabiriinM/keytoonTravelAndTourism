import Footer from "../components/Footer";
import Navbar from "../Components/Navbar";

function Contact() {
 

  return (
    <div className="bg-gray-50 min-h-screen">

      <Navbar />

      {/* HERO */}
      <div className="relative h-75 flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')"
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative text-center text-white">
          <h1 className="text-5xl font-bold">Contact Us</h1>
          <p className="mt-3 text-lg">
            Plan your next journey with us
          </p>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-10">

        {/* CONTACT INFO */}
        <div className="space-y-6">

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
            <p className="text-gray-600">
              We are available 24/7 for travel booking support and inquiries.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow space-y-4">

            <div className="flex items-center gap-3">
              <i className="fa-solid fa-phone text-teal-600"></i>
              <span>(+252) 612-289-504</span>
            </div>

            <div className="flex items-center gap-3">
              <i className="fa-solid fa-envelope text-teal-600"></i>
              <span>info@stellaryv.com</span>
            </div>

            <div className="flex items-center gap-3">
              <i className="fa-solid fa-location-dot text-teal-600"></i>
              <span>Mogadishu, Somalia</span>
            </div>

          </div>

          <div className="flex gap-4 text-2xl text-teal-600">
            <i className="fa-brands fa-facebook"></i>
            <i className="fa-brands fa-instagram"></i>
            <i className="fa-brands fa-whatsapp"></i>
            <i className="fa-brands fa-twitter"></i>
          </div>

        </div>

        {/* FORM */}
        <div className="bg-white shadow-xl rounded-2xl p-8">

          <h2 className="text-2xl font-bold mb-6">Send Message</h2>

          <form  className="space-y-4">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
            />

            <button
              type="submit"
              className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition"
            >
              Send Message
            </button>

          </form>
        </div>

      </div>


      <Footer />
    </div>
  );
}

export default Contact;