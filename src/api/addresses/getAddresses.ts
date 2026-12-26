import { axiosInstance } from '@/lib/axios-instance.lib';

export type Address = {
  id: string;
  userId: string;
  label: string;
  recipientName: string;
  phone: string;
  addressLine: string;
  province: string;
  city: string;
  district: string;
  postalCode: string | null;
  latitude: string;
  longitude: string;
  isPrimary: boolean;
  createdAt: string;
  updatedAt: string;
};

export default async function GetAddresses() {
  const res = await axiosInstance.get<{ data: Address[] }>('/addresses');

  return res?.data?.data;
}