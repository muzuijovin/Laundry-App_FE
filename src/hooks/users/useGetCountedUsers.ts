import GetCountedUsers from '@/api/users/getCountedUsers';
import { useQuery } from '@tanstack/react-query';

export default function useGetCountedUsers() {
  return useQuery({
    queryKey: ['counts'],
    queryFn: GetCountedUsers,
  });
}
