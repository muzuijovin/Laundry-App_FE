import { axiosInstance } from '@/lib/axios-instance.lib';

export type ItemFiler = {
  page: number;
  limit?: number;
  order?: string;
};

export type LaundryItem = {
  id: string;
  name: string;
  isActive: boolean;
  createdAt: string;
};

export type LaundryItemResponse = {
  data: LaundryItem[];
  totalItem: number | null;
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export default async function GetLaundryItems(filer: ItemFiler) {
  const res = await axiosInstance.get<LaundryItemResponse>('/laundry-items', {
    params: filer,
  });

  return res?.data;
}
