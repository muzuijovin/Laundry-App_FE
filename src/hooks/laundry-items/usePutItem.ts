import PutItem from '@/api/laundry-items/putItem';
import { UpdateItemOutput } from '@/features/laundry-items/validations/updateItemSchema';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function usePutItem(itemId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateItemOutput) => PutItem(data, itemId),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['laundry-items'] }),
  });
}