import GetOutlets from '@/api/outlets/getOutlets';
import { useQuery } from '@tanstack/react-query';

export function useGetOutlets() {
  return useQuery({
    queryKey: ['outlets'],
    queryFn: GetOutlets,
  });
}
