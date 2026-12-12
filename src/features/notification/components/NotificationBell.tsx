"use client";

import Link from "next/link";
import { MdNotificationsNone } from "react-icons/md";
import { useUnreadCount } from "../hooks/useNotifications";

// lonceng + jumlah notifikasi yang belum dibaca
export default function NotificationBell({ href }: { href: string }) {
  const { data: unreadCount = 0 } = useUnreadCount();

  return (
    <Link href={href} aria-label={`Notifications, ${unreadCount} unread`} className="btn btn-circle btn-ghost relative">
      <MdNotificationsNone aria-hidden="true" className="h-6 w-6" />
      {unreadCount > 0 && (
        <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-error px-1 text-xs font-bold text-error-content">
          {unreadCount > 99 ? "99+" : unreadCount}
        </span>
      )}
    </Link>
  );
}
