import { axiosInstance } from '@/lib/axios-instance.lib';

export async function VerifyEmail(token: string, password: string) {
  // BE baca token dari query, password dari body
  const res = await axiosInstance.post<{ message: string }>(
    '/auths/verify-email',
    { password },
    { params: { token } },
  );
  return res.data;
}