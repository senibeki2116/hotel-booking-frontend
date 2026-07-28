import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Add token automatically
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      const cleanToken = token.replace(/^Bearer\s+/i, "").trim();
      config.headers.Authorization = `Bearer ${cleanToken}`;
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  },
);

export default API;
