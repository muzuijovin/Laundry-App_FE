import DeleteAddress from '@/api/addresses/deleteAddress';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function useDeleteAddress(addressId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => DeleteAddress(addressId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['addresses'] }),
  });
}