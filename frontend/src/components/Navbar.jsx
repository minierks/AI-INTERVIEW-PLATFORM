import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
   <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="text-2xl font-bold text-blue-700">
          AI Interview
        </div>

        {/* Center Links */}
        <div className="hidden md:flex gap-8 text-gray-700 font-medium">
          <Link to="/">Home</Link>
        </div>

        {/* Right Actions */}
        <div className="flex gap-4 items-center">
          <Link
            to="/login"
            className="px-5 py-2 border border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

