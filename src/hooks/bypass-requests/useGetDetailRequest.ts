import GetRequestDetail from '@/api/bypass-requests/getDetailRequest';
import { useQuery } from '@tanstack/react-query';

export default function useGetDetailRequest(bypassId: string, enabled = true) {
  return useQuery({
    queryKey: ['bypass-requests', 'detail', bypassId],
    queryFn: () => GetRequestDetail(bypassId),
    enabled: enabled && !!bypassId,
  });
}
