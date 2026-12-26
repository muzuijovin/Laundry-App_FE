import PatchAddress from '@/api/addresses/patchAddress';
import { AddressOutput } from '@/features/address/validations/addressSchema';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function usePatchAddress(addressId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<AddressOutput>) => PatchAddress(data, addressId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['addresses'] }),
  });
}