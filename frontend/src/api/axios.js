import axios from "axios";

export const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL, withCredentials: true, timeout: 12000 });

api.interceptors.request.use((config) => {
  const token = window.localStorage.getItem("charity_access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
