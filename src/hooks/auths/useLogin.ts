import { Login } from '@/api/auth/login';
import { LoginOutput } from '@/features/auth/validations/loginSchema';
import { useMutation } from '@tanstack/react-query';

export default function useLogin() {
  return useMutation({
    mutationFn: (data: LoginOutput) => Login(data),
  });
}
