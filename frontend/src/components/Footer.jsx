import React from "react";
import { Facebook, Twitter, Instagram, Linkedin, Bot } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0f1222] text-gray-300 pt-20 pb-10">
  <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">

    {/* Brand */}
    <div>
      <h3 className="text-indigo-400 text-2xl font-bold mb-4">
        🎯 AI Interview
      </h3>
      <p className="text-gray-400 leading-relaxed mb-6">
        Transform your interview skills with AI-powered coaching.
        Get personalized practice and feedback to land your dream job.
      </p>

      <div className="flex gap-4">
        <span className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-indigo-500 transition cursor-pointer">f</span>
        <span className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-indigo-500 transition cursor-pointer">t</span>
        <span className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-indigo-500 transition cursor-pointer">in</span>
        <span className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-indigo-500 transition cursor-pointer">ig</span>
      </div>
    </div>

    {/* Platform */}
    <div>
      <h4 className="text-indigo-400 text-lg font-semibold mb-4">
        Platform
      </h4>
      <ul className="space-y-3 text-gray-400">
        <li className="hover:text-white cursor-pointer">How it Works</li>
        <li className="hover:text-white cursor-pointer">Features</li>
        <li className="hover:text-white cursor-pointer">Pricing</li>
        <li className="hover:text-white cursor-pointer">FAQ</li>
        <li className="hover:text-white cursor-pointer">Try Demo</li>
      </ul>
    </div>

    {/* Company */}
    <div>
      <h4 className="text-indigo-400 text-lg font-semibold mb-4">
        Company
      </h4>
      <ul className="space-y-3 text-gray-400">
        <li className="hover:text-white cursor-pointer">About Us</li>
        <li className="hover:text-white cursor-pointer">Blog</li>
        <li className="hover:text-white cursor-pointer">Careers</li>
        <li className="hover:text-white cursor-pointer">Press</li>
        <li className="hover:text-white cursor-pointer">Contact</li>
      </ul>
    </div>

  </div>

  <div className="border-t border-white/10 mt-16 pt-6 text-center text-gray-500 text-sm">
    © 2025 AI Interview Platform. All rights reserved.
  </div>
</footer>
    );
};



export default Footer;
