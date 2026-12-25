import { axiosInstance } from '@/lib/axios-instance.lib';

type ProcessBody = { bypassId: string; adminNote: string };

export async function ApproveBypassRequest({
  bypassId,
  adminNote,
}: ProcessBody) {
  const res = await axiosInstance.patch(`/bypass-requests/${bypassId}/approve`, {
    adminNote,
  });

  return res?.data?.data;
}

export async function RejectBypassRequest({
  bypassId,
  adminNote,
}: ProcessBody) {
  const res = await axiosInstance.patch(`/bypass-requests/${bypassId}/reject`, {
    adminNote,
  });

  return res?.data?.data;
}
