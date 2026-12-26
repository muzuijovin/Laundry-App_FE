"use client";

import Link from "next/link";
import Notice from "@/components/shared/Notice";
import { getErrorMessage } from "@/features/attendance/utils/attendance.util";
import { useActiveOrder } from "../hooks/useActiveOrder";
import { TASK_COPY } from "../constants/task-flow";
import { useCompleteTask } from "../hooks/useTaskActions";
import type { DriverTask } from "../types/driver.types";
import ActiveOrderPanel from "./ActiveOrderPanel";

function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-box border border-line bg-white p-8 text-center shadow-sm">
      <p className="text-sm text-ink-muted">You don&apos;t have an active order.</p>
      <Link href="/driver/requests" className="btn btn-primary">Find requests</Link>
    </div>
  );
}

// halaman tugas aktif driver: pickup sampai tiba di outlet (SCRUM-41), delivery sampai diterima customer (SCRUM-56)
export default function ActiveOrderView() {
  const { data: task, isPending, error } = useActiveOrder();
  const complete = useCompleteTask();
  const shownError = complete.error ?? error;

  // tidak bisa dibatalkan: order langsung lanjut ke status berikutnya
  const handleComplete = ({ id, type }: DriverTask) => {
    if (window.confirm(TASK_COPY[type].confirm)) complete.mutate(id);
  };

  if (isPending) return <span className="loading loading-spinner loading-md mx-auto block text-primary" />;

  return (
    <div className="flex flex-col gap-4">
      {complete.isSuccess && !task && <Notice tone="success">{TASK_COPY[complete.data.type].success(complete.data.order.orderNumber)}</Notice>}
      {shownError && <Notice tone="error">{getErrorMessage(shownError)}</Notice>}
      {task && <ActiveOrderPanel task={task} isPending={complete.isPending} onComplete={() => handleComplete(task)} />}
      {!task && !error && <EmptyState />}
    </div>
  );
}
