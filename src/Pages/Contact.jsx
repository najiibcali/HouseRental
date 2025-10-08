import React from "react";
import Footer from "./Footer";

const Contact = () => {
  return ( <>
    <div className="max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
        Contact Us 📩
      </h1>

      <div className="grid md:grid-cols-2 gap-10">
        {/* 📨 Foomka fariinta */}
        <div className="bg-white shadow-md rounded-2xl p-8">
          <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>
          <form className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Message</label>
              <textarea
                placeholder="Write your message..."
                rows="5"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md font-medium hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* 📞 Xogta xiriirka */}
        <div className="flex flex-col justify-center bg-blue-50 rounded-2xl p-8">
          <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
          <p className="text-gray-700 mb-4">
            We’d love to hear from you! Whether you’re looking to rent a house or
            list your property, our team is ready to assist you.
          </p>

          <ul className="space-y-3 text-gray-700">
            <li>
              📍 <strong>Address:</strong> Maka Al Mukarama Street, Mogadishu, Somalia
            </li>
            <li>
              📞 <strong>Phone:</strong> +252 61 234 5678
            </li>
            <li>
              ✉️ <strong>Email:</strong> info@houserental.so
            </li>
          </ul>

          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Follow us</h3>
            <div className="flex space-x-4 text-2xl text-blue-600">
              <a href="#" className="hover:text-blue-800">
                🌐
              </a>
              <a href="#" className="hover:text-blue-800">
                📘
              </a>
              <a href="#" className="hover:text-blue-800">
                🐦
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Footer/>
    </>
  );
};

export default Contact;
