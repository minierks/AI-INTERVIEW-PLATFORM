import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Signup = ({switchToLogin}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://127.0.0.1:8000/auth/signup", {
        email,
        password,
      });
      alert("Signup successful! Please login.");
      navigate("/interview");
    } catch (err) {
      setError(err.response?.data?.detail || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSignup}>
      <h2 className="text-xl font-semibold text-center mb-6">
        Sign Up
      </h2>

      {error && (
          <p className="text-red-400 text-sm mb-4 text-center">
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
        Create Account
      </button>

      <p className="text-center text-sm mt-4">
        Already have an account?{" "}
        <span
          onClick={switchToLogin}
          className="cursor-pointer underline"
        >
          Login
        </span>
      </p>
    </form>
  );
};


export default Signup;


