import { axiosInstance } from '@/lib/axios-instance.lib';
import { RegisterOutput } from '@/features/auth/validations/registerSchema';
import { AuthUserResponse } from './login';

export async function Register(data: RegisterOutput) {
  const res = await axiosInstance.post<{ message: string; data: AuthUserResponse }>(
    '/auths/register',
    data,
  );
  return res.data;
}