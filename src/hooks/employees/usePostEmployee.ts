import PostNewEmployee from '@/api/employees/postNewEmployee';
import { useMutation } from '@tanstack/react-query';

export default function usePostEmployee() {
  return useMutation({
    mutationFn: PostNewEmployee,
  });
}
