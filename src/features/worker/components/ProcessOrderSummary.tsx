"use client";

import { MdLocalLaundryService } from "react-icons/md";
import { useNow } from "@/features/attendance/hooks/useNow";
import { formatMinutes, formatTime, getInitials, toTitleCase } from "@/features/attendance/utils/attendance.util";
import type { StationProcess } from "../types/worker.types";

function Stat({ label, value, valueClass }: { label: string; value: string; valueClass: string }) {
  return (
    <div className="min-w-0 text-center">
      <dt className="text-xs text-ink-muted">{label}</dt>
      <dd className={`mt-0.5 font-heading font-bold tabular-nums ${valueClass}`}>{value}</dd>
    </div>
  );
}

// lama order berada di station ini (sejak masuk station), ikut berjalan per detik
function useTimeInStation(enteredAt: string) {
  const now = useNow();
  return now === null ? "-" : formatMinutes((now - Date.parse(enteredAt)) / 60_000);
}

// station, customer, nomor order & ringkasan: jam mulai diproses, berat asli & lama di station
export default function ProcessOrderSummary({ process }: { process: StationProcess }) {
  const { orderNumber, customer, totalWeightKg } = process.order;
  const timeInStation = useTimeInStation(process.createdAt);

  return (
    <div className="flex flex-col gap-3">
      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-text">
        <MdLocalLaundryService aria-hidden="true" className="h-4 w-4" /> Station {toTitleCase(process.station)}
      </span>
      <section aria-label="Order summary" className="flex flex-col gap-4 rounded-box border border-line bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-content">{getInitials(customer.fullName)}</span>
          <div className="min-w-0">
            <p className="wrap-break-word font-heading text-lg font-bold text-ink">{customer.fullName}</p>
            <p className="text-xs text-ink-muted"><span className="break-all font-semibold text-accent-text">{orderNumber}</span> · Entered {formatTime(process.createdAt)} WIB</p>
          </div>
        </div>
        <dl className="grid grid-cols-3 gap-2 rounded-box bg-surface-muted px-2 py-3">
          <Stat label="Started" value={process.startedAt ? formatTime(process.startedAt) : "-"} valueClass="text-ink" />
          <Stat label="Actual Weight" value={totalWeightKg ? `${Number(totalWeightKg)} kg` : "-"} valueClass="text-lg text-primary" />
          <Stat label="In Station" value={timeInStation} valueClass="text-success-text" />
        </dl>
      </section>
    </div>
  );
}
