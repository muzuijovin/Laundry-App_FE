import DeleteLaundryItem from '@/api/laundry-items/deleteLaundryItem';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function useDeleteLaundryItem(itemId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => DeleteLaundryItem(itemId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['laundry-items'] }),
  });
}
