// src/api/auth/login.ts
import { LoginOutput } from '@/features/auth/validations/loginSchema';
import { axiosInstance } from '@/lib/axios-instance.lib';

export type LoginPayload = { email: string; password: string };
export type AuthUserResponse = {
  fullName: string;
  email: string;
  role: string;
};

export async function Login(data: LoginOutput) {
  const res = await axiosInstance.post<{ data: AuthUserResponse }>(
    '/auths/login',
    data,
  );

  return res?.data;
}
