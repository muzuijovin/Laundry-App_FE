import GetOutletShifts from '@/api/shifts/getOutletShifts';
import { useQuery } from '@tanstack/react-query';

export default function useGetOutletShifts(outletId: string | null) {
  return useQuery({
    queryKey: ['shifts', outletId],
    queryFn: () => GetOutletShifts(outletId!),
    enabled: !!outletId,
  });
}
