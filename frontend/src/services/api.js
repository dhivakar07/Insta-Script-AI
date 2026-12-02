import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
  throw new Error("VITE_API_URL is not configured");
}

const api = axios.create({
  baseURL: apiUrl,
  timeout: 90000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("instascript_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Request failed. Please try again.";

    if (
      error.response?.status === 401 &&
      !window.location.pathname.startsWith("/login")
    ) {
      localStorage.removeItem("instascript_token");
      localStorage.removeItem("instascript_user");

      if (!["/login", "/register", "/"].includes(window.location.pathname)) {
        window.location.assign("/login");
      }
    }

    return Promise.reject(new Error(message));
  },
);

export default api;
