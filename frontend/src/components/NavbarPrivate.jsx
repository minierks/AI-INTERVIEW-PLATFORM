import { Link, useNavigate } from "react-router-dom";
import React from "react";
import Interview from "../pages/Interview";

const NavbarPrivate = () => {
  const navigate = useNavigate();
  const email = localStorage.getItem("userEmail");
  console.log("NavbarPrivate - Retrieved email from localStorage:", email);
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-300 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <div className="text-xl font-bold text-blue-700">
          AI Interview
        </div>

        {/* CENTER MENU */}
        <div className="hidden md:flex gap-8 font-medium text-gray-800">
          <Link to="/">Home</Link>
          <Link to="/uploadresume">Upload Resume</Link>
          <Link to="/interview">Interview</Link>
          <Link to="/feedback">Feedback</Link>
          <Link to="/history">History</Link>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          <span className="font-medium text-gray-800">
           <span>Hi, {email}</span>
          </span>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavbarPrivate;
