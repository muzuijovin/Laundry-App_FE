import GetLaundryItems, {
  ItemFiler,
} from '@/api/laundry-items/getLaundryItems';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

export default function useGetLaundryItems(filer: ItemFiler) {
  return useQuery({
    queryKey: ['laundry-items', filer],
    queryFn: () => GetLaundryItems(filer),
    placeholderData: keepPreviousData,
  });
}
