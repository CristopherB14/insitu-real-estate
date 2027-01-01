import axios from "axios";
import { getUserSession } from "./auth";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Send the session token on every request; the server checks it and the user's role.
API.interceptors.request.use((config) => {
  const user = getUserSession();
  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

// An expired or invalid session logs the user out instead of failing silently.
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && getUserSession()) {
      localStorage.removeItem("user");
    }
    return Promise.reject(error);
  }
);

export default API;
