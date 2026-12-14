import type { ApiResponse } from "@/features/attendance/types/attendance.types";

export type AppNotification = {
  id: string;
  orderId: string | null;
  type: string;
  title: string;
  message: string;
  // null = belum dibaca
  readAt: string | null;
  createdAt: string;
};

export type NotificationsResponse = ApiResponse<AppNotification[]> & {
  meta: { page: number; totalPage: number; limit: number; totalNotifications: number };
};

export type NotificationsQuery = { page: number; limit: number; isRead?: boolean };
