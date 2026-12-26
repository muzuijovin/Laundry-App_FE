import { axiosInstance } from '@/lib/axios-instance.lib';
import { Bypass } from './getRequests';

type BypassDetailResponse = {
  data: Bypass;
};
export default async function GetRequestDetail(bypassId: string) {
  const res = await axiosInstance.get<BypassDetailResponse>(
    `/bypass-requests/${bypassId}`,
  );

  return res?.data?.data;
}
