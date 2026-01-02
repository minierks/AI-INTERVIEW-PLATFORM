import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

// Signup
export const signup = (data) => API.post("/signup", data);

// Login
export const login = (data) => API.post("/login", data);

// Protected route
export const getProtected = (token) =>
  API.get("/protected", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

export default API;

