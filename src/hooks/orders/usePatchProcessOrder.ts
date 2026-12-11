import PatchProcessOrder from '@/api/orders/patchProcessOrder';
import { ProcessOrderOutput } from '@/features/order/validations/processOrderSchema';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function usePatchProcessOrder(orderId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ProcessOrderOutput) => PatchProcessOrder(data, orderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order', orderId] });
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}
