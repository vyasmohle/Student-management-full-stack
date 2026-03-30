import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

// Auth endpoints
export const authAPI = {
  signup: (data) => API.post("/auth/signup", data),
  login: (data) => API.post("/auth/login", data),
  changePassword: (data) => API.post("/auth/change-password", data),
  resetPassword: (data) => API.post("/auth/reset-password", data),
};

// Student endpoints
export const studentAPI = {
  getAllStudents: () => API.get("/students"),
  getMyData: () => API.get("/students/me"),
  addStudent: (data) => API.post("/students", data),
  updateStudent: (id, data) => API.put(`/students/${id}`, data),
  deleteStudent: (id) => API.delete(`/students/${id}`),
  getDashboard: () => API.get("/students/dashboard"),
};

export default API;