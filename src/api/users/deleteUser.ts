import { axiosInstance } from '@/lib/axios-instance.lib';

export default async function DeleteUser(userId: string) {
  const res = await axiosInstance.delete(`/users/delete/${userId}`);

  return res?.data?.data;
}
