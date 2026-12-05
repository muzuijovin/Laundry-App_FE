import DeleteUser from '@/api/users/deleteUser';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function useDeleteUser(userId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => DeleteUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.invalidateQueries({ queryKey: ['counts'] });
    },
  });
}
