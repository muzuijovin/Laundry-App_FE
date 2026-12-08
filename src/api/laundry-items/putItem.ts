import { UpdateItemOutput } from '@/features/laundry-items/validations/updateItemSchema';
import { axiosInstance } from '@/lib/axios-instance.lib';

export default async function PutItem(data: UpdateItemOutput, itemId: string) {
  const res = await axiosInstance.put(`/laundry-items/${itemId}`, data);

  return res?.data?.data;
}