import GetAddresses from '@/api/addresses/getAddresses';
import { useQuery } from '@tanstack/react-query';

export default function useGetAddresses() {
  return useQuery({
    queryKey: ['addresses'],
    queryFn: GetAddresses,
  });
}