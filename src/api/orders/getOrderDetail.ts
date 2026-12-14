import { axiosInstance } from '@/lib/axios-instance.lib';

export type OrderDetail = {
  id: string;
  orderNumber: string;
  status: string;
  scheduledPickupAt: string;
  distanceKm: string;
  processedAt: string | null;
  address: {
    recipientName: string;
    phone: string;
    addressLine: string;
    district: string;
    city: string;
  };
  customer: { fullName: string; email: string };
  outlet: { name: string };
  driverTasks: { driver: { user: { fullName: string } } | null }[];
};

export default async function GetOrderDetail(
  orderId: string,
): Promise<OrderDetail> {
  const res = await axiosInstance.get(`/orders/${orderId}`);

  return res?.data?.data;
}
