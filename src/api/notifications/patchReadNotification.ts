import type { ApiResponse } from "@/features/attendance/types/attendance.types";
import type { AppNotification } from "@/features/notification/types/notification.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

export default async function PatchReadNotification(id: string) {
  const res = await axiosInstance.patch<ApiResponse<AppNotification>>(`/notifications/${id}/read`);
  return res.data.data;
}
