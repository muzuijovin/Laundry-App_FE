import { CreateItemOutput } from '@/features/laundry-items/validations/createItemSchema';
import { axiosInstance } from '@/lib/axios-instance.lib';

export default async function PostNewItem(data: CreateItemOutput) {
  const res = await axiosInstance.post('/laundry-items/add', data);

  return res?.data?.data;
}
