// src/api/auth/logout.ts
import { axiosInstance } from "@/lib/axios-instance.lib";

export async function logout() {
  await axiosInstance.post("/auths/logout");
}