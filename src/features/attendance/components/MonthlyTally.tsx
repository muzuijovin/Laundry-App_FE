"use client";

import type { IconType } from "react-icons";
import { MdAlarmOff, MdCheckCircleOutline, MdWorkHistory } from "react-icons/md";
import { useNow } from "../hooks/useNow";
import type { AttendanceSummaryData } from "../types/attendance.types";
import { formatMonthYear } from "../utils/attendance.util";

type TallyItem = { Icon: IconType; label: string; value: number | undefined; tone: string };

// urutan DOM dt -> dd (wajib di HTML), angka ditampilkan di atas label lewat order
function TallyCard({ Icon, label, value, tone }: TallyItem) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-box border border-line bg-white px-2 py-4 text-center shadow-sm">
      <span aria-hidden="true" className={`order-1 mb-1 flex h-8 w-8 items-center justify-center rounded-full ${tone}`}>
        <Icon className="h-4 w-4" />
      </span>
      <dt className="order-3 text-xs font-medium text-ink-muted">{label}</dt>
      <dd className="order-2 font-heading text-2xl font-bold tabular-nums text-ink">{value ?? "-"}</dd>
    </div>
  );
}

// rekap bulan ini dari BE: hari hadir, berapa kali telat & total jam kerja (dibulatkan ke bawah)
export default function MonthlyTally({ month }: { month?: AttendanceSummaryData["month"] }) {
  const now = useNow();
  const items: TallyItem[] = [
    { Icon: MdCheckCircleOutline, label: "Days Present", value: month?.presentDays, tone: "bg-success-soft text-success-text" },
    { Icon: MdAlarmOff, label: "Late", value: month?.lateDays, tone: "bg-danger-soft text-danger-text" },
    { Icon: MdWorkHistory, label: "Total Hours", value: month && Math.floor(month.workMinutes / 60), tone: "bg-accent-soft text-accent-text" },
  ];

  return (
    <section aria-labelledby="monthly-tally-title" className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-2">
        <h2 id="monthly-tally-title" className="font-heading text-lg font-bold text-ink">This Month&apos;s Attendance</h2>
        <span className="text-xs font-medium text-ink-muted">{now ? formatMonthYear(now) : ""}</span>
      </div>
      <dl className="grid grid-cols-3 gap-3">
        {items.map((item) => <TallyCard key={item.label} {...item} />)}
      </dl>
    </section>
  );
}
