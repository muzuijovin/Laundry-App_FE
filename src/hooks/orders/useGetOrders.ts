import GetOrders, { OrderFilter } from '@/api/orders/getOrders';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

export default function useGetOrders(filter: OrderFilter) {
  return useQuery({
    queryKey: ['orders', filter],
    queryFn: () => GetOrders(filter),
    placeholderData: keepPreviousData,
  });
}
