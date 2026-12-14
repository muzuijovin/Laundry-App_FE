import { Register } from '@/api/auth/register';
import { RegisterOutput } from '@/features/auth/validations/registerSchema';
import { useMutation } from '@tanstack/react-query';

export default function useRegister() {
  return useMutation({
    mutationFn: (data: RegisterOutput) => Register(data),
  });
}