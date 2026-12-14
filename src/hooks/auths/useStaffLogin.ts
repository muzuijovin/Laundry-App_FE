import PostStaffLogin from '@/api/auth/staffLogin';
import { LoginOutput } from '@/features/auth/validations/loginSchema';
import { useMutation } from '@tanstack/react-query';

export default function usePostStaffLogin() {
  return useMutation({
    mutationFn: (data: LoginOutput) => PostStaffLogin(data),
  });
}
