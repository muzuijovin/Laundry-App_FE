"use client";

import type { IconType } from "react-icons";
import { MdLogin, MdLogout, MdOutlineSchedule, MdOutlineTimer } from "react-icons/md";
import { useNow } from "../hooks/useNow";
import type { Attendance, AttendanceSummaryData } from "../types/attendance.types";
import { formatMinutes, formatTime, getLateMinutesNow, getWorkedMinutes } from "../utils/attendance.util";
import PunctualityBadges from "./PunctualityBadges";

type Shift = AttendanceSummaryData["shift"];
type Row = { Icon: IconType; label: string; value: string };

// baris detail: jadwal shift selalu tampil, jam masuk/pulang & jam kerja muncul setelah clock-in
function getRows(shift: Shift, attendance: Attendance | null, now: number | null): Row[] {
  const rows: Row[] = [
    { Icon: MdOutlineSchedule, label: "Shift schedule", value: shift ? `${shift.name} · ${shift.startTime}–${shift.endTime}` : "No shift assigned" },
  ];
  if (!attendance) return rows;
  const worked = getWorkedMinutes(attendance, now);
  rows.push({ Icon: MdLogin, label: "Clocked in", value: formatTime(attendance.clockInAt) });
  if (attendance.clockOutAt) rows.push({ Icon: MdLogout, label: "Clocked out", value: formatTime(attendance.clockOutAt) });
  rows.push({ Icon: MdOutlineTimer, label: "Work hours", value: worked === null ? "-" : formatMinutes(worked) });
  return rows;
}

// jadwal shift & jam kerja hari ini di bawah tombol absen
export default function ShiftDetails({ shift, attendance }: { shift: Shift; attendance: Attendance | null }) {
  const now = useNow();

  return (
    <dl className="flex flex-col gap-2 rounded-box bg-surface-muted px-4 py-3 text-sm">
      {getRows(shift, attendance, now).map(({ Icon, label, value }) => (
        <div key={label} className="flex items-center justify-between gap-3">
          <dt className="flex items-center gap-2 text-ink-muted">
            <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
            {label}
          </dt>
          <dd className="text-right font-semibold tabular-nums text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

// sebelum clock-in: perkiraan dari jam shift (telat kalau absen sekarang); sesudahnya: hasil hitung BE
export function ClockStatusBadge({ shift, attendance }: { shift: Shift; attendance: Attendance | null }) {
  const now = useNow();
  if (attendance) return <PunctualityBadges attendance={attendance} />;
  if (!shift || now === null) return null;
  // workStartAt cuma dicek ada/tidak oleh PunctualityBadges, diisi jam shift supaya badge tampil
  return <PunctualityBadges attendance={{ lateMinutes: getLateMinutesNow(shift.startTime, now), earlyCheckoutMinutes: 0, workStartAt: shift.startTime }} />;
}
