import GetLanding, { UserCoords } from '@/api/landing/getLanding';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

export function useGetLanding(coords: UserCoords | null) {
  return useQuery({
    queryKey: ['landing', coords],
    queryFn: () => GetLanding(coords),
    placeholderData: keepPreviousData,
  });
}