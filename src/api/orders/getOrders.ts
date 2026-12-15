import { axiosInstance } from '@/lib/axios-instance.lib';

export type OrderFilter = {
  page: number;
  limit?: number;
  sortBy?: string;
  order?: string;
  outletId?: string;
  status?: string;
  isPaid?: string;
  date?: string;
};

export type Order = {
  id: string;
  orderNumber: string;
  status: string;
  totalPrice: number | null;
  totalWeightKg: string | null;
  distanceKm: string;
  paidAt: string | null;
  createdAt: string;
  customer: {
    fullName: string;
  };
  outlet: {
    name: string;
    district: string;
  };
  address: {
    recipientName: string;
    phone: string;
  };
};

export type OrderResponse = {
  data: Order[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export default async function GetOrders(filter: OrderFilter) {
  const res = await axiosInstance.get<OrderResponse>('/orders', {
    params: filter,
  });

  return res?.data;
}
