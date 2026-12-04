import { axiosInstance } from '@/lib/axios-instance.lib';

export default async function GetCountedUsers() {
  const res = await axiosInstance.get('/users/counts');

  return res?.data?.data;
}
