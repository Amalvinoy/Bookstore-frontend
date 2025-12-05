import React from "react";
import { FaUser, FaFacebookF, FaInstagram, FaTimes, FaBars } from "react-icons/fa";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="w-full bg-white shadow-md">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="https://cdn-icons-png.flaticon.com/512/29/29302.png"
            alt="Book Icon"
            className="w-8 h-8"
          />
          <h1 className="text-xl font-bold text-black">BOOK STORE</h1>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex gap-6 bg-gray-900 px-8 py-2 rounded-full text-white">
          <Link to="/" className="hover:text-gray-300">Home</Link>
          <Link to="/books" className="hover:text-gray-300">Books</Link>
          <Link to="/careers" className="hover:text-gray-300">Careers</Link>
          <Link to="/contact" className="hover:text-gray-300">Contact</Link>
        </nav>

        {/* Right Side Icons */}
        <div className="flex items-center gap-4">
          <FaInstagram className="cursor-pointer hover:text-pink-600" />
          <FaFacebookF className="cursor-pointer hover:text-blue-600" />
          <Link
            to="/login"
            className="border border-black px-3 py-1 rounded-md flex items-center gap-1 hover:bg-black hover:text-white transition"
          >
            <FaUser />
            <span>Login</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
