import { RequestPickupOutput } from '@/features/order/validations/requestPickupSchema';
import { axiosInstance } from '@/lib/axios-instance.lib';

export default async function PostRequestPickup(data: RequestPickupOutput) {
  const res = await axiosInstance.post('/orders/request', data);

  return res?.data?.data;
}