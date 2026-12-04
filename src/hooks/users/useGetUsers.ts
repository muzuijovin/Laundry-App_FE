import GetUsers, { UserFilter } from '@/api/users/getUsers';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

export default function useGetUsers(filter: UserFilter) {
  return useQuery({
    queryKey: ['users', filter],
    queryFn: () => GetUsers(filter),
    placeholderData: keepPreviousData,
  });
}
