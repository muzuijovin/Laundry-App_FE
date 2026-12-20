"use client";

import NotificationList from "@/features/notification/components/NotificationList";
import { ROLES } from "@/constants/roles";
import withAuthGuard from "@/hoc/withAuthGuard";

function WorkerNotificationsPage() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-6">
      <h1 className="mb-4 font-heading text-2xl font-bold text-ink">Notifications</h1>
      <NotificationList getTargetHref={({ orderId }) => (orderId ? `/worker/orders/${orderId}` : "/worker/orders")} />
    </main>
  );
}

export default withAuthGuard(WorkerNotificationsPage, [ROLES.WORKER]);
