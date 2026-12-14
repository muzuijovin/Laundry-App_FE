import axios from 'axios';
import { useAuthStore } from '@/stores/auth.store';

export const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1',
  withCredentials: true,
});

const EXCLUDED_FROM_RETRY = ['/auths/login', '/auths/refresh'];

let refreshPromise: Promise<boolean> | null = null;

async function refreshSession(): Promise<boolean> {
  try {
    await axiosInstance.post('/auths/refresh');
    return true;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      useAuthStore.getState().clearAuth();
    }
    return false;
  } finally {
    refreshPromise = null;
  }
}

axiosInstance.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    const isExcluded = EXCLUDED_FROM_RETRY.some((url) =>
      original?.url?.includes(url),
    );

    if (error.response?.status === 401 && !original._retry && !isExcluded) {
      original._retry = true;

      if (!refreshPromise) {
        refreshPromise = refreshSession();
      }

      const isRefreshed = await refreshPromise;
      if (isRefreshed) return axiosInstance(original);
    }

    return Promise.reject(error);
  },
);
