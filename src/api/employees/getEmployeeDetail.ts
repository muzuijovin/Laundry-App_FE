import { axiosInstance } from '@/lib/axios-instance.lib';

export type EmployeeDetail = {
  id: string;
  userId: string;
  outletId: string | null;
  shiftId: string | null;
  station: string | null;
  user: {
    fullName: string;
    email: string;
    phone: string | null;
    role: string;
    avatarUrl: string | null;
  };
};

export default async function GetEmployeeDetail(
  employeeId: string,
): Promise<EmployeeDetail> {
  const res = await axiosInstance.get(`/employees/detail/${employeeId}`);

  return res?.data?.data;
}
