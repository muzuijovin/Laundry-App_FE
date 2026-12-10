"use client";

import { useNow } from "../hooks/useNow";
import type { Attendance } from "../types/attendance.types";
import { formatMinutes, formatTime, getWorkedMinutes } from "../utils/attendance.util";
import PunctualityBadges from "./PunctualityBadges";

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-box border border-line bg-white p-3 text-center shadow-sm">
      <dt className="text-xs text-ink-muted">{label}</dt>
      <dd className="mt-1 font-heading text-lg font-semibold tabular-nums text-ink">{value}</dd>
    </div>
  );
}

// info shift hari ini: status telat / pulang cepat & jam wajib selesai
function ShiftInfo({ attendance }: { attendance: Attendance }) {
  if (!attendance.requiredEndAt) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-box border border-line bg-white px-4 py-3 text-sm shadow-sm">
      <PunctualityBadges attendance={attendance} />
      <span className="text-ink-muted">
        Required until <span className="font-semibold tabular-nums text-ink">{formatTime(attendance.requiredEndAt)}</span>
      </span>
    </div>
  );
}

// ringkasan hari ini: jam masuk, jam pulang & jam kerja yang dihitung (mengikuti shift, lembur tidak dihitung)
export default function AttendanceSummary({ attendance }: { attendance: Attendance | null }) {
  const now = useNow();
  const workedMinutes = attendance ? getWorkedMinutes(attendance, now) : null;

  return (
    <div className="flex flex-col gap-3">
      {attendance && <ShiftInfo attendance={attendance} />}
      <dl className="grid grid-cols-3 gap-3">
        <SummaryItem label="Clock In" value={attendance ? formatTime(attendance.clockInAt) : "--:--"} />
        <SummaryItem label="Clock Out" value={attendance?.clockOutAt ? formatTime(attendance.clockOutAt) : "--:--"} />
        <SummaryItem label="Work Hours" value={workedMinutes === null ? "-" : formatMinutes(workedMinutes)} />
      </dl>
    </div>
  );
}
