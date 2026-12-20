"use client";

import { useRef } from "react";
import { MdErrorOutline, MdInfoOutline } from "react-icons/md";
import { useClockInOut } from "../hooks/useClockInOut";
import { useTodayAttendance } from "../hooks/useTodayAttendance";
import { getAttendanceStatus, getErrorMessage } from "../utils/attendance.util";
import AttendanceButton from "./AttendanceButton";
import AttendanceStatusTabs from "./AttendanceStatusTabs";
import AttendanceSummary from "./AttendanceSummary";
import ClockCard from "./ClockCard";
import ClockOutDialog from "./ClockOutDialog";

const cardClass = "rounded-box border border-line bg-white p-5 shadow-sm";

// banner info (biru muda) & error (merah muda) ala Figma
function Notice({
  tone,
  title,
  children,
}: {
  tone: "info" | "error";
  title?: string;
  children: React.ReactNode;
}) {
  const isInfo = tone === "info";
  const Icon = isInfo ? MdInfoOutline : MdErrorOutline;
  return (
    <div
      role={isInfo ? "status" : "alert"}
      className={`flex gap-3 rounded-box px-4 py-3 text-sm ${isInfo ? "bg-accent-soft text-accent-text" : "bg-danger-soft text-danger-text"}`}
    >
      <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
      <div>
        {title && <p className="font-semibold">{title}</p>}
        <p>{children}</p>
      </div>
    </div>
  );
}

// halaman absensi harian driver & worker (SCRUM-22, SCRUM-23)
export default function AttendanceView() {
  const { data: attendance, isPending, isError, error } = useTodayAttendance();
  const mutation = useClockInOut();
  const status = getAttendanceStatus(attendance);
  // clock-out tidak bisa dibatalkan, jadi dikonfirmasi dulu lewat modal
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeDialog = () => dialogRef.current?.close();

  if (isPending)
    return (
      <span className="loading loading-spinner loading-md mx-auto block text-primary" />
    );
  if (isError) return <Notice tone="error">{getErrorMessage(error)}</Notice>;

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4">
      {status === "NOT_CLOCKED_IN" && (
        <Notice tone="info" title="Shift Notice">
          You must clock in before you can process orders.
        </Notice>
      )}
      <AttendanceStatusTabs status={status} />
      <section className={`${cardClass} flex flex-col gap-6`}>
        <ClockCard />
        <AttendanceButton
          status={status}
          isPending={mutation.isPending}
          onClockIn={() => mutation.mutate("in")}
          onClockOut={() => dialogRef.current?.showModal()}
        />
        {mutation.isError && (
          <Notice tone="error">{getErrorMessage(mutation.error)}</Notice>
        )}
      </section>
      <AttendanceSummary attendance={attendance ?? null} />
      {attendance && (
        <ClockOutDialog
          ref={dialogRef}
          attendance={attendance}
          isPending={mutation.isPending}
          onConfirm={() => mutation.mutate("out", { onSettled: closeDialog })}
        />
      )}
    </div>
  );
}
