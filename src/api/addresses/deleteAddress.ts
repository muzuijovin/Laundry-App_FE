import { axiosInstance } from '@/lib/axios-instance.lib';

export default async function DeleteAddress(addressId: string) {
  const res = await axiosInstance.delete(`/addresses/${addressId}`);

  return res?.data?.data;
}