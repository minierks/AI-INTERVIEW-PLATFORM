import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/axios";

const Login = ({ switchToSignup }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

   const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });
    
      console.log("LOGIN RESPONSE:", res.data);
      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("userEmail", res.data.email);
      
      navigate("/UploadResume");
       console.log("LOGIN RESPONSE:", res.data);
    } catch (err) {
      setError(err.response?.data?.detail || "Login failed");
    }
  };
console.log("Login component rendered");

return (
    <form onSubmit={handleLogin}>
      <h2 className="text-xl font-semibold text-center mb-6">
        Login
      </h2>

      {error && (
        <p className="text-red-300 text-sm mb-4 text-center">
          {error}
        </p>
      )}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
       className="w-full mb-4 rounded-full bg-black/40 px-5 py-3 text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-blue-500 transition"
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full mb-4 rounded-full bg-black/40 px-5 py-3 text-white placeholder-white/50 outline-none focus:ring-2 focus:ring-blue-500 transition"
        required
      />

      <button
        type="submit"
       className="w-full py-3 rounded-full font-semibold text-white
bg-gradient-to-r from-blue-700 to-indigo-800
hover:shadow-[0_0_20px_rgba(168,85,247,0.8)]
transition-all duration-300"

      >
        Login
      </button>

      <p className="text-center text-sm mt-4">
        Not a member?{" "}
        <span
          onClick={switchToSignup}
          className="cursor-pointer underline "
        >
          Sign up
        </span>
      </p>
    </form>
  );
};



export default  Login;