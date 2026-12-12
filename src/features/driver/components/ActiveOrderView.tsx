"use client";

import Link from "next/link";
import Notice from "@/components/shared/Notice";
import { getErrorMessage } from "@/features/attendance/utils/attendance.util";
import { useActiveOrder } from "../hooks/useActiveOrder";
import { useCompletePickup } from "../hooks/usePickupActions";
import ActiveOrderPanel from "./ActiveOrderPanel";

function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-box border border-line bg-white p-8 text-center shadow-sm">
      <p className="text-sm text-ink-muted">You don&apos;t have an active order.</p>
      <Link href="/driver/requests" className="btn btn-primary">Find requests</Link>
    </div>
  );
}

// halaman tugas aktif driver: proses pickup sampai laundry tiba di outlet (SCRUM-41)
export default function ActiveOrderView() {
  const { data: task, isPending, error } = useActiveOrder();
  const complete = useCompletePickup();
  const shownError = complete.error ?? error;

  // tidak bisa dibatalkan: order langsung lanjut diproses outlet admin
  const handleComplete = (taskId: string) => {
    if (window.confirm("Has the laundry arrived at the outlet? This can't be undone.")) complete.mutate(taskId);
  };

  if (isPending) return <span className="loading loading-spinner loading-md mx-auto block text-primary" />;

  return (
    <div className="flex flex-col gap-4">
      {complete.isSuccess && !task && <Notice tone="success">Pickup completed. Order {complete.data.order.orderNumber} has arrived at the outlet.</Notice>}
      {shownError && <Notice tone="error">{getErrorMessage(shownError)}</Notice>}
      {task && <ActiveOrderPanel task={task} isPending={complete.isPending} onComplete={() => handleComplete(task.id)} />}
      {!task && !error && <EmptyState />}
    </div>
  );
}
