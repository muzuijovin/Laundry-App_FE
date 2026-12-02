import PostNewOutlet from '@/api/outlets/postNewOutlet';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function usePostNewOutlet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PostNewOutlet,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['outlets'] }),
  });
}
