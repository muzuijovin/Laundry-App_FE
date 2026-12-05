import { axiosInstance } from '@/lib/axios-instance.lib';

export type UserFilter = {
  page: number;
  limit?: number;
  role?: string;
  sortBy?: string;
  order?: string;
  outletId?: string;
  station?: string;
};

export type User = {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  avatarUrl: string;
  role: string;
  createdAt: string;
  emailVerifiedAt: string | null;
  employee: {
    id: string;
    station: string | null;
    outlet: {
      id: string;
      name: string;
    } | null;
  } | null;
};

export type UserResponse = {
  data: User[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export default async function GetUsers(filter: UserFilter) {
  const res = await axiosInstance.get<UserResponse>('/users', {
    params: filter,
  });

  return res?.data;
}
