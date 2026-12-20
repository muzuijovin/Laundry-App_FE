"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Notice from "@/components/shared/Notice";
import Pagination from "@/components/shared/Pagination";
import { formatShortDate, formatTime, getErrorMessage } from "@/features/attendance/utils/attendance.util";
import { useNotifications, useReadNotification } from "../hooks/useNotifications";
import type { AppNotification } from "../types/notification.types";

const PAGE_SIZE = 10;

function NotificationItem({ item, onOpen }: { item: AppNotification; onOpen: (item: AppNotification) => void }) {
  const isUnread = !item.readAt;
  return (
    <li>
      <button type="button" onClick={() => onOpen(item)} className={`flex w-full gap-3 rounded-box border border-line p-4 text-left shadow-sm transition hover:border-primary ${isUnread ? "bg-accent-soft" : "bg-white"}`}>
        <span aria-hidden="true" className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${isUnread ? "bg-primary" : "bg-line"}`} />
        <span className="min-w-0">
          <span className="block font-semibold text-ink">
            {item.title}
            {isUnread && <span className="sr-only"> (unread)</span>}
          </span>
          <span className="block text-sm text-ink-muted">{item.message}</span>
          <span className="mt-1 block text-xs text-ink-muted">{formatShortDate(item.createdAt)}, {formatTime(item.createdAt)} WIB</span>
        </span>
      </button>
    </li>
  );
}

// daftar notifikasi user yang login; klik = tandai dibaca lalu buka halaman tujuan
export default function NotificationList({ getTargetHref }: { getTargetHref: (item: AppNotification) => string }) {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [isUnreadOnly, setIsUnreadOnly] = useState(false);
  const { data, isPending, isError, error, isFetching } = useNotifications({ page, limit: PAGE_SIZE, isRead: isUnreadOnly ? false : undefined });
  const { mutate: readNotification } = useReadNotification();

  const openNotification = (item: AppNotification) => {
    if (!item.readAt) readNotification(item.id);
    router.push(getTargetHref(item));
  };
  const toggleUnread = () => {
    setIsUnreadOnly(!isUnreadOnly);
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-4">
      <label className="flex min-h-11 items-center gap-2 self-end text-sm text-ink-muted">
        <input type="checkbox" className="toggle toggle-primary toggle-sm" checked={isUnreadOnly} onChange={toggleUnread} />
        Unread only
      </label>
      {isPending && <span role="status" aria-label="Loading notifications" className="loading loading-spinner loading-md mx-auto text-primary" />}
      {isError && <Notice tone="error">{getErrorMessage(error)}</Notice>}
      {data?.notifications.length === 0 && <p className="rounded-box border border-line bg-white p-8 text-center text-sm text-ink-muted">No notifications yet.</p>}
      {data && (
        <>
          <ul className="flex flex-col gap-3">
            {data.notifications.map((item) => <NotificationItem key={item.id} item={item} onOpen={openNotification} />)}
          </ul>
          <Pagination label="Notification pages" page={data.meta.page} totalPage={data.meta.totalPage} summary={`${data.meta.totalNotifications} notifications`} isFetching={isFetching} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
