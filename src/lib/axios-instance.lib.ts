import axios from "axios";
import { useAuthStore } from "@/stores/auth.store";

export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1",
  withCredentials: true,
});

// Auth endpoints are expected to return 401 (wrong password, no session yet),
// so they must not trigger the global logout.
const SKIP_401 = ["/auth/login", "/auth/me"];

axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => {
    const url: string = error.config?.url ?? "";
    if (error.response?.status === 401 && !SKIP_401.some((p) => url.includes(p))) {
      useAuthStore.getState().clearAuth();
    }
    return Promise.reject(error);
  },
);