import { axiosInstance } from '@/lib/axios-instance.lib';

export default async function GetOutlets() {
  const res = await axiosInstance.get('/outlets/all');

  return res?.data?.data;
}
