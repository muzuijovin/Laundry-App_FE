import type { NotificationsQuery, NotificationsResponse } from "@/features/notification/types/notification.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

// notifikasi milik user yang login
export default async function GetNotifications(query: NotificationsQuery) {
  const res = await axiosInstance.get<NotificationsResponse>("/notifications", { params: query });
  return { notifications: res.data.data, meta: res.data.meta };
}
