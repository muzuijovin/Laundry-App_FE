import { axiosInstance } from '@/lib/axios-instance.lib';

export default async function GetOutletShifts(outletId: string) {
  const res = await axiosInstance.get('/shifts/outlet', {
    params: { outletId },
  });

  return res?.data?.data;
}
