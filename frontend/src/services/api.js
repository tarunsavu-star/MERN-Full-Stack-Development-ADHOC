import axios from "axios";

const api = axios.create({ baseURL: "/api" });

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("taskflow_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authService = {
  register: async (name, email, password) =>
    (await api.post("/auth/register", { name, email, password })).data,
  login: async (email, password) =>
    (await api.post("/auth/login", { email, password })).data,
  getProfile: async () => (await api.get("/auth/profile")).data,
  updateProfile: async (data) => (await api.put("/auth/profile", data)).data,
};

export const taskService = {
  getTasks: async (params = {}) => (await api.get("/tasks", { params })).data,
  getStats: async () => (await api.get("/tasks/stats")).data,
  createTask: async (task) => (await api.post("/tasks", task)).data,
  updateTask: async (id, task) => (await api.put(`/tasks/${id}`, task)).data,
  deleteTask: async (id) => (await api.delete(`/tasks/${id}`)).data,
};

export default api;
