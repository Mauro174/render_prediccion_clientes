// src/pages/axiosConfig.ts
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: false,
});

api.interceptors.request.use((config) => {
  const auth = localStorage.getItem('auth');
  config.headers = config.headers ?? {};
  if (auth) {
    config.headers.Authorization = `Basic ${auth}`;
  } else {
    delete config.headers.Authorization;
  }
  return config;
});

export default api;
