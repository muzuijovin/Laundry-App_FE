// src/api/auth/getMe.ts
import { axiosInstance } from "@/lib/axios-instance.lib";
import type { AuthUserResponse } from "./login";

export async function getMe() {
  const { data } = await axiosInstance.get<{ data: AuthUserResponse }>("/auth/me");
  return data.data;
}