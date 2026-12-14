import axios, { InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/stores/auth.store";

export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1",
  withCredentials: true,
});

const SKIP_REFRESH = [
  "/auths/login",
  "/auths/register",
  "/auths/verify-email",
  "/auths/resend-verification",
  "/auths/refresh",
];

let refreshPromise: Promise<unknown> | null = null;

axiosInstance.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
    const url: string = original?.url ?? "";

    if (error.response?.status !== 401 || SKIP_REFRESH.some((p) => url.includes(p)))
      return Promise.reject(error);

    if (!original._retry) {
      original._retry = true;
      try {
        // beberapa request 401 bersamaan cukup refresh 1x
        refreshPromise ??= axiosInstance
          .post("/auths/refresh")
          .finally(() => (refreshPromise = null));
        await refreshPromise;
        return axiosInstance(original); // ulangi request dengan cookie baru
      } catch {
        // session 24 jam habis → logout di bawah
      }
    }

    useAuthStore.getState().clearAuth();
    return Promise.reject(error);
  },
);