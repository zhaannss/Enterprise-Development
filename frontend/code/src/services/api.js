import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080",
  headers: { "Content-Type": "application/json" },
});

let accessToken = null;

export const setAccessToken = (token) => {
  accessToken = token;
};

api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  config.headers["X-Correlation-Id"] = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
  return config;
});

export const recipeApi = {
  list: (params) => api.get("/api/v1/recipes", { params }),
  get: (id) => api.get(`/api/v1/recipes/${id}`),
  create: (data) => api.post("/api/v1/recipes", data),
  submit: (id) => api.post(`/api/v1/recipes/${id}/submit`),
  approve: (id) => api.post(`/api/v1/recipes/${id}/approve`),
  pending: (params) => api.get("/api/v1/recipes/pending", { params }),
  my: (params) => api.get("/api/v1/recipes/my", { params }),
};

export const authApi = {
  register: (data) => api.post("/api/v1/auth/register", data),
  login: (data) => api.post("/api/v1/auth/login", data),
  me: () => api.get("/api/me"),
};

export const savedApi = {
  list: () => api.get("/api/v1/saved-recipes"),
  save: (id) => api.post(`/api/v1/saved-recipes/${id}`),
  remove: (id) => api.delete(`/api/v1/saved-recipes/${id}`),
};

export const profileApi = { get: () => api.get("/api/v1/profile") };

export default api;
