import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white py-10 mt-10 absolute w-full ">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 sm:grid-cols-2 gap-8 bottom-0 w-full">
        {/* Column 1 - Logo & Description */}
        <div>
          <h2 className="text-2xl font-bold mb-3">🏠 House Rental</h2>
          <p className="text-gray-200">
            Find your dream home across Somalia — from cozy apartments to
            luxurious villas. We make renting simple, safe, and fast.
          </p>
        </div>

        {/* Column 2 - Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-100">
            <li>
              <Link to="/" className="hover:underline hover:text-gray-200">
                Home
              </Link>
            </li>
            <li>
              <Link to="/houses" className="hover:underline hover:text-gray-200">
                Houses
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:underline hover:text-gray-200">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline hover:text-gray-200">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3 - Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Contact Us</h3>
          <p className="text-gray-100">📍 Mogadishu, Somalia</p>
          <p className="text-gray-100">📞 +252 61 393 5156</p>
          <p className="text-gray-100">✉️ info@houserental.so</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center mt-8 border-t border-blue-400 pt-4 text-gray-200">
        © {new Date().getFullYear()} House Rental. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
