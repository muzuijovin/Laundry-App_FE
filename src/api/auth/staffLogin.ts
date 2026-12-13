import { LoginOutput } from '@/features/auth/validations/loginSchema';
import { axiosInstance } from '@/lib/axios-instance.lib';
import { AuthUserResponse } from './login';

export default async function PostStaffLogin(data: LoginOutput) {
  const res = await axiosInstance.post<{ data: AuthUserResponse }>(
    '/auths/login/staff',
    data,
  );

  return res?.data;
}
