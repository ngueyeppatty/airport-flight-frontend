import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // Your backend URL
});

// Attach the login token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("skyvista_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid, log out
      localStorage.removeItem("skyvista_token");
      localStorage.removeItem("skyvista_user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;