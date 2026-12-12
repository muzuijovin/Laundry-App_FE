import PostRequestPickup from '@/api/orders/postRequestPickup';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function usePostRequestPickup() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PostRequestPickup,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['orders'] }),
  });
}