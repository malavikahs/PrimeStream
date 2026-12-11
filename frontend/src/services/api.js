
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach JWT token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("primeToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Authentication APIs
export const authAPI = {
  register: (data) => API.post("/auth/register", data),
  login: (data) => API.post("/auth/login", data),
};

// Movie APIs
export const movieAPI = {
  getAll: (params) => API.get("/movies", { params }),
  getById: (id) => API.get(`/movies/${id}`),
  create: (data) => API.post("/movies", data),
  update: (id, data) => API.put(`/movies/${id}`, data),
  delete: (id) => API.delete(`/movies/${id}`),
};

// Web series APIs
export const seriesAPI = {
  getAll: (params) => API.get("/series", { params }),
  getById: (id) => API.get(`/series/${id}`),
  getEpisodes: (id) => API.get(`/series/${id}/episodes`),
  create: (data) => API.post("/series", data),
  update: (id, data) => API.put(`/series/${id}`, data),
  delete: (id) => API.delete(`/series/${id}`),
  addEpisode: (id, data) =>
    API.post(`/series/${id}/episodes`, data),
};

// User APIs
export const userAPI = {
  getProfile: () => API.get("/users/profile"),
  updateProfile: (data) => API.put("/users/profile", data),
};

// Watchlist APIs
export const watchlistAPI = {
  getAll: () => API.get("/watchlist"),
  add: (data) => API.post("/watchlist", data),
  remove: (id) => API.delete(`/watchlist/${id}`),
};

// Watch history APIs
export const historyAPI = {
  getAll: () => API.get("/history"),
  add: (data) => API.post("/history", data),
};

// Subscription APIs
export const subscriptionAPI = {
  getAll: () => API.get("/subscriptions"),
  subscribe: (data) => API.post("/subscriptions", data),
};

// Admin APIs
export const adminAPI = {
  getDashboard: () => API.get("/admin/dashboard"),
  getUsers: () => API.get("/admin/users"),
  getMovies: () => API.get("/admin/movies"),
  getSeries: () => API.get("/admin/series"),
};

export default API;
