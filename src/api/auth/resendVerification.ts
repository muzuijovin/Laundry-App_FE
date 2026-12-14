import { axiosInstance } from '@/lib/axios-instance.lib';
import { ResendVerificationOutput } from '@/features/auth/validations/registerSchema';

export async function ResendVerification(data: ResendVerificationOutput) {
  const res = await axiosInstance.post<{ message: string }>(
    '/auths/resend-verification',
    data,
  );
  return res.data;
}