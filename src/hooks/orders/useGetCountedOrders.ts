import GetCountedOrders from '@/api/orders/getCountedOrders';
import { useQuery } from '@tanstack/react-query';

export default function useGetCountedOrders() {
  return useQuery({
    queryKey: ['orders', 'count'],
    queryFn: GetCountedOrders,
  });
}
