import { ProcessOrderOutput } from '@/features/order/validations/processOrderSchema';
import { axiosInstance } from '@/lib/axios-instance.lib';

export default async function PatchProcessOrder(
  data: ProcessOrderOutput,
  orderId: string,
) {
  const res = await axiosInstance.patch(`/orders/process/${orderId}`, data);

  return res?.data?.data;
}
