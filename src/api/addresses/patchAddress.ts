import { AddressOutput } from '@/features/address/validations/addressSchema';
import { axiosInstance } from '@/lib/axios-instance.lib';

export default async function PatchAddress(
  data: Partial<AddressOutput>,
  addressId: string,
) {
  const res = await axiosInstance.patch(`/addresses/${addressId}`, data);

  return res?.data?.data;
}