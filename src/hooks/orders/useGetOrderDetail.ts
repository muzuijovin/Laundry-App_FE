import GetOrderDetail from '@/api/orders/getOrderDetail';
import { useQuery } from '@tanstack/react-query';

export default function useGetOrderDetail(orderId: string) {
  return useQuery({
    queryKey: ['order', orderId],
    queryFn: () => GetOrderDetail(orderId),
    enabled: !!orderId,
  });
}
