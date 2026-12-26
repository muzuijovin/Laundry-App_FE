"use client";

import Link from "next/link";
import { MdLockOutline, MdOutlineCheckCircle, MdOutlineStorefront } from "react-icons/md";
import { useAttendanceSummary } from "@/features/attendance/hooks/useAttendanceSummary";
import type { AttendanceStatus } from "@/features/attendance/types/attendance.types";
import type { DriverTask } from "../types/driver.types";

// chip status absensi; selain sedang bertugas, driver belum / tidak bisa mengambil order
const STATUS_CHIP: Record<AttendanceStatus, { label: string; className: string }> = {
  WORKING: { label: "Clocked in · Ready for tasks", className: "bg-success-soft text-success-text" },
  NOT_CLOCKED_IN: { label: "Not clocked in", className: "bg-warning-soft text-warning-text" },
  DONE: { label: "Clocked out for today", className: "bg-surface-sunken text-ink-muted" },
};

// absensi hari ini, outlet & shift driver; kalau belum bertugas diarahkan ke halaman absensi
export function DriverStatusCard({ status }: { status: AttendanceStatus | null }) {
  const { data: summary } = useAttendanceSummary();
  const chip = status ? STATUS_CHIP[status] : null;
  const shift = summary?.shift;

  return (
    <section aria-label="Your status" className="flex flex-col gap-3 rounded-box border border-line bg-white p-4 shadow-sm">
      {chip && (
        <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${chip.className}`}>
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" /> {chip.label}
        </span>
      )}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
        <p className="flex items-center gap-1.5 font-semibold text-ink">
          <MdOutlineStorefront aria-hidden="true" className="h-5 w-5 text-primary" /> {summary?.outlet?.name ?? "Outlet"}
        </p>
        {shift && <p className="text-xs text-ink-muted">{shift.name} ({shift.startTime} – {shift.endTime})</p>}
      </div>
      {status && status !== "WORKING" && (
        <p className="text-sm text-ink-muted">
          {status === "DONE" ? "You can't take orders after clocking out." : "Clock in to start taking orders."}{" "}
          {status === "NOT_CLOCKED_IN" && <Link href="/driver/attendance" className="font-semibold text-accent-text underline">Go to attendance</Link>}
        </p>
      )}
    </section>
  );
}

// "Free" = boleh ambil order baru, "1 Active Order" = selesaikan dulu yang sedang dikerjakan (maksimal 1)
export function DriverModeToggle({ activeTask }: { activeTask: DriverTask | null | undefined }) {
  const segment = "flex min-h-11 items-center justify-center gap-2 rounded-box px-3 text-sm font-semibold";

  return (
    <div className="grid grid-cols-2 gap-1 rounded-box bg-surface-muted p-1">
      <span aria-current={!activeTask ? "true" : undefined} className={`${segment} ${!activeTask ? "bg-white text-accent-text shadow-sm" : "text-ink-muted"}`}>
        <MdOutlineCheckCircle aria-hidden="true" className="h-5 w-5" /> Free
      </span>
      {activeTask ? (
        <Link href="/driver/active-order" aria-label={`1 active order, ${activeTask.order.orderNumber}. Open active order`} className={`${segment} bg-white text-accent-text shadow-sm`}>
          <MdLockOutline aria-hidden="true" className="h-5 w-5" /> 1 Active Order
        </Link>
      ) : (
        <span className={`${segment} text-ink-muted`}>
          <MdLockOutline aria-hidden="true" className="h-5 w-5" /> No Active Order
        </span>
      )}
    </div>
  );
}
