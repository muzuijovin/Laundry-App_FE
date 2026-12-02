import PostEmployee from '@/api/employees/postEmployee';
import { useMutation } from '@tanstack/react-query';

export default function usePostEmployee() {
  return useMutation({
    mutationFn: PostEmployee,
  });
}
