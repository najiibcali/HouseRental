import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-white pt-5   py-4 shadow-md ">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4  ">
        {/* Logo */}
        <Link to="/">
        <h1 className="text-2xl font-bold">🏠 HouseRental</h1>
        </Link>
        {/* Navigation Links */}
        <nav className="space-x-6">
         <Link to="/"> <a  className="hover:text-gray-200">
            Home
          </a>
          </Link>
          <Link to="/About">
          <a  className="hover:text-gray-200">
            About
          </a>
          </Link>
          <Link to="/Houses">
          <a  className="hover:text-gray-200">
            Houses
          </a>
          </Link>
          <Link to="/Contact">
          <a  className="hover:text-gray-200">
            Contact
          </a>
          </Link>
          <Link to="/Login">
          <a  className="bg-white text-blue-600 px-4 py-1 rounded-md font-semibold hover:bg-gray-100"
          >
            Login
          </a>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
