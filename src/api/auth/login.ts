// src/api/auth/login.ts
import { axiosInstance } from "@/lib/axios-instance.lib";

export type LoginPayload = { email: string; password: string };
export type AuthUserResponse = { username: string; email: string; role: string };

export async function login(payload: LoginPayload) {
  const { data } = await axiosInstance.post<{ data: AuthUserResponse }>("/auth/login", payload);
  return data.data;
}