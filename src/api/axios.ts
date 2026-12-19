/** @format */

import axios from "axios";
import { clearToken, getToken } from "./token.ts";

export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });
// before every request
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// after any request :if 401, clear the token and go to /auth
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401 && getToken()) {
      clearToken();
      window.location.replace("/auth");
    }
    return Promise.reject(error);
  },
);
