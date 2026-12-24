import PostNewAddress from '@/api/addresses/postNewAddress';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function usePostNewAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PostNewAddress,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['addresses'] }),
  });
}