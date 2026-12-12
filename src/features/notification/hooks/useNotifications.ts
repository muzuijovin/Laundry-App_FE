import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import GetNotifications from "@/api/notifications/getNotifications";
import PatchReadNotification from "@/api/notifications/patchReadNotification";
import type { NotificationsQuery } from "../types/notification.types";

const NOTIFICATIONS_KEY = ["notifications"] as const;

// dicek tiap 30 detik supaya notifikasi baru muncul tanpa refresh
const POLLING_MS = 30_000;

export function useNotifications(query: NotificationsQuery) {
  return useQuery({
    queryKey: [...NOTIFICATIONS_KEY, query],
    queryFn: () => GetNotifications(query),
    placeholderData: keepPreviousData,
    refetchInterval: POLLING_MS,
  });
}

// jumlah belum dibaca untuk badge lonceng, cukup ambil meta nya
export function useUnreadCount() {
  return useQuery({
    queryKey: [...NOTIFICATIONS_KEY, "unread-count"],
    queryFn: () => GetNotifications({ page: 1, limit: 1, isRead: false }),
    select: (data) => data.meta.totalNotifications,
    refetchInterval: POLLING_MS,
  });
}

export function useReadNotification() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PatchReadNotification,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_KEY }),
  });
}
