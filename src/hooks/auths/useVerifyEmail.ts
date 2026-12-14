import { VerifyEmail } from '@/api/auth/verifyEmail';
import { useMutation } from '@tanstack/react-query';

export default function useVerifyEmail() {
  return useMutation({
    mutationFn: ({ token, password }: { token: string; password: string }) =>
      VerifyEmail(token, password),
  });
}