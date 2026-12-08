import PostNewItem from '@/api/laundry-items/postNewItem';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function usePostNewItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PostNewItem,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['laundry-items'] }),
  });
}
