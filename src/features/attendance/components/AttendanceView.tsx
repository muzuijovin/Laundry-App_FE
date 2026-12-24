"use client";

import { useRef } from "react";
import { MdErrorOutline, MdInfoOutline } from "react-icons/md";
import { useAttendanceSummary } from "../hooks/useAttendanceSummary";
import { useClockInOut } from "../hooks/useClockInOut";
import { useTodayAttendance } from "../hooks/useTodayAttendance";
import { getAttendanceStatus, getErrorMessage } from "../utils/attendance.util";
import AttendanceButton from "./AttendanceButton";
import AttendanceStatusTabs from "./AttendanceStatusTabs";
import ClockCard from "./ClockCard";
import ClockOutDialog from "./ClockOutDialog";
import MonthlyTally from "./MonthlyTally";
import RecentAttendance from "./RecentAttendance";
import ShiftDetails, { ClockStatusBadge } from "./ShiftDetails";
import WorkerIdentityCard from "./WorkerIdentityCard";

const cardClass = "rounded-box border border-line bg-white p-5 shadow-sm";

type NoticeProps = { tone: "info" | "error"; title?: string; children: React.ReactNode };

// banner info (biru muda) & error (merah muda) ala Figma, ikon di dalam lingkaran
function Notice({ tone, title, children }: NoticeProps) {
  const isInfo = tone === "info";
  const Icon = isInfo ? MdInfoOutline : MdErrorOutline;
  return (
    <div role={isInfo ? "status" : "alert"} className={`flex gap-3 rounded-box px-4 py-3 text-sm ${isInfo ? "bg-accent-soft text-accent-text" : "bg-danger-soft text-danger-text"}`}>
      <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/70">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        {title && <p className="font-semibold">{title}</p>}
        <p>{children}</p>
      </div>
    </div>
  );
}

// halaman absensi harian driver & worker (SCRUM-22, SCRUM-23), tampilan mengikuti Figma "Absensi Pekerja"
export default function AttendanceView({ historyHref }: { historyHref: string }) {
  const { data: attendance, isPending, isError, error } = useTodayAttendance();
  const { data: summary } = useAttendanceSummary();
  const mutation = useClockInOut();
  const status = getAttendanceStatus(attendance);
  // clock-out tidak bisa dibatalkan, jadi dikonfirmasi dulu lewat modal
  const dialogRef = useRef<HTMLDialogElement>(null);
  const today = attendance ?? null;
  const shift = summary?.shift ?? null;

  if (isPending) return <span className="loading loading-spinner loading-md mx-auto block text-primary" />;
  if (isError) return <Notice tone="error">{getErrorMessage(error)}</Notice>;

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-5">
      <WorkerIdentityCard summary={summary} status={status} />
      {status === "NOT_CLOCKED_IN" && <Notice tone="info" title="Shift Notice">You must clock in before you can process orders.</Notice>}
      <AttendanceStatusTabs status={status} />
      <section aria-label="Clock in and out" className={`${cardClass} flex flex-col gap-5`}>
        <ClockCard badge={<ClockStatusBadge shift={shift} attendance={today} />} />
        <AttendanceButton status={status} isPending={mutation.isPending} onClockIn={() => mutation.mutate("in")} onClockOut={() => dialogRef.current?.showModal()} />
        {mutation.isError && <Notice tone="error">{getErrorMessage(mutation.error)}</Notice>}
        <ShiftDetails shift={shift} attendance={today} />
      </section>
      <MonthlyTally month={summary?.month} />
      <RecentAttendance historyHref={historyHref} />
      {today && <ClockOutDialog ref={dialogRef} attendance={today} isPending={mutation.isPending} onConfirm={() => mutation.mutate("out", { onSettled: () => dialogRef.current?.close() })} />}
    </div>
  );
}
