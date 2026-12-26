import GetBypassRequests, {
  BypassFilter,
} from '@/api/bypass-requests/getRequests';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

export default function useGetBypassRequests(filter: BypassFilter) {
  return useQuery({
    queryKey: ['bypass-requests', filter],
    queryFn: () => GetBypassRequests(filter),
    placeholderData: keepPreviousData,
  });
}
