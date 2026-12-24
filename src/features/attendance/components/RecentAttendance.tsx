"use client";

import Link from "next/link";
import { MdAccessTime, MdEventAvailable } from "react-icons/md";
import { useAttendanceLogs } from "../hooks/useAttendanceLogs";
import type { AttendanceLog } from "../types/attendance.types";
import { formatLogDay, formatMinutes, formatTime, getWorkedMinutes } from "../utils/attendance.util";
import PunctualityBadges from "./PunctualityBadges";

const RECENT_QUERY = { page: 1, limit: 3, order: "desc" } as const;

// "07:55 – 16:05 (8h 10m)", atau "07:55 – now" kalau belum clock-out
function getTimeRange(log: AttendanceLog) {
  if (!log.clockOutAt) return `${formatTime(log.clockInAt)} – now`;
  return `${formatTime(log.clockInAt)} – ${formatTime(log.clockOutAt)} (${formatMinutes(getWorkedMinutes(log, null) ?? 0)})`;
}

function LogItem({ log }: { log: AttendanceLog }) {
  const isLate = log.lateMinutes > 0;
  const Icon = isLate ? MdAccessTime : MdEventAvailable;

  return (
    <li className="flex items-center justify-between gap-3 rounded-box border border-line bg-white p-4 shadow-sm">
      <div className="flex min-w-0 items-center gap-3">
        <span aria-hidden="true" className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${isLate ? "bg-danger-soft text-danger-text" : "bg-success-soft text-success-text"}`}>
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="font-semibold text-ink">{formatLogDay(log.attendanceDate)}</p>
          <p className="text-sm tabular-nums text-ink-muted">{getTimeRange(log)}</p>
        </div>
      </div>
      <PunctualityBadges attendance={log} />
    </li>
  );
}

// 3 absensi terakhir; daftar lengkap (filter & pagination) ada di halaman riwayat
export default function RecentAttendance({ historyHref }: { historyHref: string }) {
  const { data, isPending, isError } = useAttendanceLogs(RECENT_QUERY);

  return (
    <section aria-labelledby="recent-attendance-title" className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-2">
        <h2 id="recent-attendance-title" className="font-heading text-lg font-bold text-ink">Recent Attendance</h2>
        <Link href={historyHref} className="link link-primary inline-flex min-h-11 items-center text-sm font-semibold no-underline">View all</Link>
      </div>
      {isPending && <span role="status" aria-label="Loading recent attendance" className="loading loading-spinner loading-md mx-auto text-primary" />}
      {isError && <p className="text-sm text-danger-text">Couldn&apos;t load your recent attendance.</p>}
      {data?.logs.length === 0 && <p className="rounded-box border border-line bg-white p-4 text-center text-sm text-ink-muted">No attendance recorded yet.</p>}
      {!!data?.logs.length && <ul className="flex flex-col gap-3">{data.logs.map((log) => <LogItem key={log.id} log={log} />)}</ul>}
    </section>
  );
}
