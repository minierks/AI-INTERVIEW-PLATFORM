import axios from "./axios";

export const login = async (email, password) => {
  const response = await axios.post(
    "/auth/login",
    new URLSearchParams({
      username: email,   // FastAPI expects `username`
      password: password,
    })
  );
  return response.data;
};

export const signup = async (email, password) => {
  const response = await axios.post("/auth/signup", {
    email,
    password,
  });
  return response.data;
};



