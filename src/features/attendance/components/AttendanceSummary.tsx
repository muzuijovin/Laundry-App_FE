"use client";

import { useNow } from "../hooks/useNow";
import type { Attendance } from "../types/attendance.types";
import { formatDuration, formatTime } from "../utils/attendance.util";

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-box border border-line bg-white p-3 text-center shadow-sm">
      <dt className="text-xs text-ink-muted">{label}</dt>
      <dd className="mt-1 font-heading text-lg font-semibold tabular-nums text-ink">
        {value}
      </dd>
    </div>
  );
}

// ringkasan hari ini: jam masuk, jam pulang & durasi kerja
export default function AttendanceSummary({
  attendance,
}: {
  attendance: Attendance | null;
}) {
  const now = useNow();
  const clockIn = attendance?.clockInAt;
  const clockOut = attendance?.clockOutAt;
  const endAt = clockOut ?? now;
  // now null saat render di server, durasi baru dihitung setelah di browser
  const duration = clockIn && endAt ? formatDuration(clockIn, endAt) : "-";

  return (
    <dl className="grid grid-cols-3 gap-3">
      <SummaryItem
        label="Clock In"
        value={clockIn ? formatTime(clockIn) : "--:--"}
      />
      <SummaryItem
        label="Clock Out"
        value={clockOut ? formatTime(clockOut) : "--:--"}
      />
      <SummaryItem label="Work Duration" value={duration} />
    </dl>
  );
}
