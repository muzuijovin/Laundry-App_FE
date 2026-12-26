import { AddressOutput } from '@/features/address/validations/addressSchema';
import { axiosInstance } from '@/lib/axios-instance.lib';

export default async function PostNewAddress(data: AddressOutput) {
  const res = await axiosInstance.post('/addresses/create', data);

  return res?.data?.data;
}