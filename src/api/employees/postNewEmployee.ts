import { EmployeeRegisterOutput } from '@/features/admin/validations/employeeRegisterSchema';
import { axiosInstance } from '@/lib/axios-instance.lib';

export default async function PostNewEmployee(data: EmployeeRegisterOutput) {
  const formData = new FormData();

  formData.append('fullName', data.fullName);
  formData.append('email', data.email);
  if (data.phone) formData.append('phone', data.phone);
  formData.append('role', data.role);
  formData.append('outletId', data.outletId);
  formData.append('shiftId', data.shiftId);
  if (data.station) formData.append('station', data.station);
  if (data.avatarUrl?.length) formData.append('avatarUrl', data.avatarUrl[0]);

  const res = await axiosInstance.post('/employees/register', formData);
  return res?.data?.data;
}
