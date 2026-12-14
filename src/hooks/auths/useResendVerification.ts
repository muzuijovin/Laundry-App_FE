import { ResendVerification } from '@/api/auth/resendVerification';
import { ResendVerificationOutput } from '@/features/auth/validations/registerSchema';
import { useMutation } from '@tanstack/react-query';

export default function useResendVerification() {
  return useMutation({
    mutationFn: (data: ResendVerificationOutput) => ResendVerification(data),
  });
}