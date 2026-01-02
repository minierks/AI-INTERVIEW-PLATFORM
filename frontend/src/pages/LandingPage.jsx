import React from "react";
import FeatureCard from "../components/FeaturedCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
const LandingPage = () => {
     const navigate = useNavigate();
     const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <div onClick={scrollToTop} className="min-h-screen bg-gradient-to-br from-indigo-50 → to-purple-100">
      {/* Hero Section */}
      <section className="w-full min-h-[65vh] flex items-center justify-center
bg-gradient-to-r from-blue-500 via-indigo-500 to-slate-600"
>
  <div className="text-center max-w-3xl px-6">
    
    <h1 className="text-white text-4xl md:text-5xl font-bold">
      AI Interview Platform
    </h1>

    <p className="mt-5 text-base md:text-lg text-blue-100 leading-relaxed">
      Transform your interview experience with our intelligent AI-powered system.
      Conduct seamless interviews, receive real-time evaluations, and generate
      comprehensive feedback using advanced language models.
    </p>

    <button  onClick={() => navigate("/login")}
      className="mt-8 bg-white text-indigo-700 font-semibold
      px-8 py-3 rounded-full shadow-md
      hover:bg-blue-50 transition"
    >
      Get Started Now
    </button>

  </div>
</section>

      

    <section className="bg-gray-50 py-20">

      <h2 className="text-4xl font-bold text-center mb-14">
       Our Key Features
      </h2>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-6">

        <FeatureCard
          icon="🔐"
          title="Secure Authentication"
          description="Enterprise-grade security with JWT/Firebase authentication ensures complete data protection."
          gradient="bg-gradient-to-r from-indigo-400 to-purple-500"
        />

        <FeatureCard
          icon="🤖"
          title="Smart Question Generator"
          description="AI dynamically generates tailored interview questions using advanced LLM technology."
          gradient="bg-gradient-to-r from-pink-400 to-red-400"
        />

        <FeatureCard
          icon="🎤"
          title="Voice-Powered Interviews"
          description="Natural interview conversations with real-time speech recognition."
          gradient="bg-gradient-to-r from-sky-400 to-cyan-400"
        />

        <FeatureCard
          icon="📊"
          title="Intelligent Analytics"
          description="Detailed AI-driven performance insights and reports."
          gradient="bg-gradient-to-r from-green-400 to-emerald-400"
        />

      </div>
    </section>
    <section
  className="
    w-full py-24
    bg-gradient-to-r from-blue-500 via-indigo-500 to-slate-600
    text-center
  "
>
  <h2 className="text-white text-4xl font-extrabold mb-4">
    Ready to Transform Your Hiring?
  </h2>

  <p className="text-indigo-100 text-lg max-w-2xl mx-auto mb-10">
    Experience the future of recruitment with our AI-powered interview platform
  </p>

  <button  onClick={() => navigate("/login")}
    className="
      inline-flex items-center gap-2
      bg-white text-indigo-600 font-semibold
      px-10 py-4 rounded-full
      shadow-lg
      hover:bg-indigo-50 transition
    "
  >
    🚀 Try Demo Interview
  </button>
</section>

        <Footer />
    </div>
  );
};

export default LandingPage;
