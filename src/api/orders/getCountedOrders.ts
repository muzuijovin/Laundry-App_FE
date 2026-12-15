import { axiosInstance } from '@/lib/axios-instance.lib';

export default async function GetCountedOrders() {
  const res = await axiosInstance.get('/orders/count');

  return res?.data?.data;
}
