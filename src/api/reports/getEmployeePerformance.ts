import { axiosInstance } from '@/lib/axios-instance.lib';

export type ReportFilter = {
  outletId?: string;
  startDate?: string;
  endDate?: string;
};

type Report = {
  id: string;
  fullName: string;
  role: 'WORKER' | 'DRIVER';
  station: string | null;
  outlet: {
    name: string;
    district: string;
  };
  pickup: number;
  delivery: number;
  totalJobs: number;
};

export type ReportResponse = {
  data: Report[];
  meta: {
    startDate?: string;
    endDate?: string;
  };
};

export default async function GetEmployeePerformance(filter: ReportFilter) {
  const res = await axiosInstance.get<ReportResponse>(
    '/reports/employee-performance',
    {
      params: filter,
    },
  );

  return res?.data;
}
