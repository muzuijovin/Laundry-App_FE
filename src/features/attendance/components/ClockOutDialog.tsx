"use client";

import type { Ref } from "react";
import { useNow } from "../hooks/useNow";
import type { Attendance } from "../types/attendance.types";
import { formatMinutes, formatTime, getMinutesUntilRequiredEnd, getRequiredMinutes, getWorkedMinutes } from "../utils/attendance.util";

// hitungan dimulai dari jam shift kalau datang lebih awal, atau dari jam clock-in kalau telat
function getStartNote({ clockInAt, workStartAt }: Attendance) {
  if (!workStartAt) return `Counted from ${formatTime(clockInAt)}, when you clocked in.`;
  const isEarlyArrival = Date.parse(clockInAt) < Date.parse(workStartAt);
  if (isEarlyArrival) return `Counted from ${formatTime(workStartAt)}, when your shift started. You clocked in at ${formatTime(clockInAt)}.`;
  return `Counted from ${formatTime(workStartAt)}, when you clocked in.`;
}

function WorkProgress({ attendance, now }: { attendance: Attendance; now: number }) {
  const worked = getWorkedMinutes(attendance, now) ?? 0;
  const required = getRequiredMinutes(attendance);

  return (
    <div className="rounded-box bg-surface-muted p-4">
      <p className="text-sm text-ink-muted">You&apos;ve worked</p>
      <p className="text-ink">
        <span className="font-heading text-3xl font-bold tabular-nums">{formatMinutes(worked)}</span>
        {required !== null && <span className="text-sm text-ink-muted"> of {formatMinutes(required)}</span>}
      </p>
      {required !== null && <progress aria-label="Work hours completed" className="progress progress-primary mt-2 w-full" value={worked} max={required} />}
      <p className="mt-2 text-sm text-ink-muted">{getStartNote(attendance)}</p>
    </div>
  );
}

// peringatan kalau pulang sebelum jam wajib selesai
function EarlyWarning({ attendance, now }: { attendance: Attendance; now: number }) {
  const earlyMinutes = getMinutesUntilRequiredEnd(attendance, now);
  if (!earlyMinutes || !attendance.requiredEndAt) return null;

  return (
    <p className="rounded-box bg-warning-soft px-4 py-3 text-sm text-warning-text">
      Your shift ends at {formatTime(attendance.requiredEndAt)}. Clocking out now will be recorded as early checkout ({formatMinutes(earlyMinutes)}).
    </p>
  );
}

type ClockOutDialogProps = {
  ref: Ref<HTMLDialogElement>;
  attendance: Attendance;
  isPending: boolean;
  onConfirm: () => void;
};

// konfirmasi clock-out + jam kerja yang dihitung; angkanya ikut berjalan selama modal terbuka
export default function ClockOutDialog({ ref, attendance, isPending, onConfirm }: ClockOutDialogProps) {
  const now = useNow();

  return (
    <dialog ref={ref} aria-labelledby="clock-out-title" className="modal modal-bottom sm:modal-middle">
      <div className="modal-box flex flex-col gap-4">
        <h2 id="clock-out-title" className="text-lg font-bold text-ink">Clock out now?</h2>
        {now !== null && <WorkProgress attendance={attendance} now={now} />}
        {now !== null && <EarlyWarning attendance={attendance} now={now} />}
        <p className="text-sm text-ink-muted">You can&apos;t clock in again today.</p>
        {/* method="dialog": tombol Cancel menutup modal tanpa JS tambahan */}
        <form method="dialog" className="grid grid-cols-2 gap-3">
          <button type="submit" className="btn min-h-11" disabled={isPending}>Cancel</button>
          <button type="button" className="btn btn-error min-h-11" disabled={isPending} onClick={onConfirm}>
            {isPending && <span className="loading loading-spinner loading-sm" />}
            Clock Out
          </button>
        </form>
      </div>
    </dialog>
  );
}
