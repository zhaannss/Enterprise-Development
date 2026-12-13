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
  list: (params, signal) => api.get("/api/v1/recipes", { params, signal }),
  get: (id, signal) => api.get(`/api/v1/recipes/${id}`, { signal }),
  create: (data) => api.post("/api/v1/recipes", data),
  submit: (id) => api.post(`/api/v1/recipes/${id}/submit`),
  approve: (id) => api.post(`/api/v1/recipes/${id}/approve`),
  pending: (params, signal) => api.get("/api/v1/recipes/pending", { params, signal }),
  my: (params) => api.get("/api/v1/recipes/my", { params }),
};

export const authApi = {
  register: (data) => api.post("/api/v1/auth/register", data),
  login: (data) => api.post("/api/v1/auth/login", data),
  me: () => api.get("/api/me"),
};

export const savedApi = {
  list: (signal) => api.get("/api/v1/saved-recipes", { signal }),
  save: (id) => api.post(`/api/v1/saved-recipes/${id}`),
  remove: (id) => api.delete(`/api/v1/saved-recipes/${id}`),
};

export const profileApi = { get: (signal) => api.get("/api/v1/profile", { signal }) };

export default api;
