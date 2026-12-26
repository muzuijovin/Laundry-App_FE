"use client";

import { useNow } from "../hooks/useNow";
import { formatTime } from "../utils/attendance.util";

// jam besar WIB yang berjalan per detik; badge ketepatan waktu di pojok kanan atas
export default function ClockCard({ badge }: { badge?: React.ReactNode }) {
  const now = useNow();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Current Time</p>
        {badge}
      </div>
      <div className="flex flex-col items-center gap-1 text-center">
        <p className="font-heading text-5xl font-bold tabular-nums text-ink">
          {now ? formatTime(now, true) : "--:--:--"}
        </p>
        <p className="text-xs font-medium text-ink-muted">Western Indonesia Time (WIB)</p>
      </div>
    </div>
  );
}
