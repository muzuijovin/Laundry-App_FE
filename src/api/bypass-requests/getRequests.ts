import { axiosInstance } from '@/lib/axios-instance.lib';

export type BypassStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export type BypassFilter = {
  page: number;
  limit?: number;
  status?: BypassStatus;
};

type Items = {
  quantity: number;
  laundryItem: {
    id: string;
    name: string;
  };
};

export type Bypass = {
  id: string;
  reason: string;
  status: string;
  adminNote: string | null;
  handledAt: string | null;
  createdAt: string;
  requestedBy: {
    user: {
      fullName: string;
    };
  };
  handledBy: {
    user: {
      fullName: string;
    };
  } | null;
  stationProcess: {
    id: string;
    station: string;
    order: {
      id: string;
      orderNumber: string;
      items: Items[];
    };
    items: Items[];
  };
};

export type BypassResponse = {
  data: Bypass[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export default async function GetBypassRequests(filter: BypassFilter) {
  const res = await axiosInstance.get<BypassResponse>('/bypass-requests', {
    params: filter,
  });

  return res?.data;
}
