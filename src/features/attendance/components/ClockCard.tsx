"use client";

import { useNow } from "../hooks/useNow";
import { formatLongDate, formatTime } from "../utils/attendance.util";

// jam besar WIB yang berjalan per detik
export default function ClockCard() {
  const now = useNow();

  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
        Current Time
      </p>
      <p className="font-heading text-5xl font-bold tabular-nums text-ink">
        {now ? formatTime(now, true) : "--:--:--"}
      </p>
      <p className="text-sm text-ink-muted">Western Indonesia Time (WIB)</p>
      <p className="text-xs text-ink-muted">
        {now ? formatLongDate(now) : " "}
      </p>
    </div>
  );
}
