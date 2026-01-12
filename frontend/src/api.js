import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.29.15:5000/api", // 🔴 change IP if needed
});

api.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default api;
