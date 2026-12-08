import { axiosInstance } from '@/lib/axios-instance.lib';

export default async function DeleteLaundryItem(itemId: string) {
  const res = await axiosInstance.delete(`/laundry-items/delete/${itemId}`);

  return res?.data?.data;
}
