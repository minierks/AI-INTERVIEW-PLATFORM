import { useState } from "react";
import Login from "./Login";
import Signup from "./Signup";
import Navbar from "../components/Navbar";
const AuthContainer = ({ defaultMode = "login" }) => {
const [isLogin, setIsLogin] = useState(defaultMode === "Login");


  return (
   <div className="min-h-screen flex items-center justify-center
bg-gradient-to-br from-blue-400 via-indigo-300 to-slate-500">
      <div className="absolute inset-0 bg-black/10" />
    <div className="relative w-[420px] rounded-3xl
bg-white/10 backdrop-blur-2xl
border border-white/20
shadow-[0_20px_50px_rgba(0,0,0,0.4)]
p-8 text-white">


        {/* Toggle Buttons */}
        <div className="flex mb-6 bg-black/30 rounded-full p-1 backdrop-blur-md">
          <button
            onClick={() => setIsLogin(true)}
           className={`flex-1 py-2 rounded-full font-semibold transition-all duration-300
${isLogin
  ? "bg-gradient-to-r from-blue-500 to-indigo-300 text-white shadow-lg scale-105"
  : "text-white/60 hover:text-white"
}`}

          >
            Login
          </button>

          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 rounded-full font-semibold transition-all duration-300
${!isLogin
  ? "bg-gradient-to-r from-blue-500 to-indigo-300 text-white shadow-lg scale-105"
  : "text-white/60 hover:text-white"
}`}

          >
            Sign Up
          </button>
        </div>

        {isLogin ? (
          <Login switchToSignup={() => setIsLogin(false)} />
        ) : (
          <Signup switchToLogin={() => setIsLogin(true)} />
        )}
      </div>
    </div>
  );
};

export default AuthContainer;
