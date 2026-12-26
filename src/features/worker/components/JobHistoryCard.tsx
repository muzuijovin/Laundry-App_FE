import { MdCheckCircleOutline, MdScale, MdTimer } from "react-icons/md";
import { formatMinutes, formatShortDate, formatTime, toTitleCase } from "@/features/attendance/utils/attendance.util";
import type { JobHistoryItem } from "../types/worker.types";

// lama pengerjaan dari ambil order sampai selesai
function getDuration({ startedAt, completedAt }: JobHistoryItem) {
  if (!startedAt || !completedAt) return null;
  return formatMinutes((Date.parse(completedAt) - Date.parse(startedAt)) / 60_000);
}

// jumlah per item hasil hitung worker di station ini
function ItemCounts({ items }: Pick<JobHistoryItem, "items">) {
  const counted = items.filter((item) => item.quantity > 0);
  if (!counted.length) return null;

  return (
    <ul aria-label="Item counts" className="flex flex-wrap gap-2">
      {counted.map(({ quantity, laundryItem }) => (
        <li key={laundryItem.id} className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-text">
          {laundryItem.name} × {quantity}
        </li>
      ))}
    </ul>
  );
}

// satu job yang sudah selesai
export default function JobHistoryCard({ job }: { job: JobHistoryItem }) {
  const { order, station, completedAt } = job;
  const duration = getDuration(job);

  return (
    <li className="flex min-w-0 flex-col gap-3 rounded-box border border-line bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs text-ink-muted">Order Number</p>
          <h2 className="break-all text-lg font-bold text-ink">{order.orderNumber}</h2>
        </div>
        <span className="shrink-0 rounded-full bg-info-soft px-2.5 py-1 text-xs font-semibold text-info-text">{toTitleCase(station)}</span>
      </div>
      <p className="wrap-break-word font-semibold text-ink">{order.customer.fullName}</p>
      <ItemCounts items={job.items} />
      <ul className="mt-auto flex flex-col gap-2 rounded-box bg-surface-muted p-3 text-sm text-ink-muted">
        {order.totalWeightKg && (
          <li className="flex items-start gap-2">
            <MdScale aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
            {Number(order.totalWeightKg)} kg
          </li>
        )}
        {completedAt && (
          <li className="flex items-start gap-2 text-success-text">
            <MdCheckCircleOutline aria-hidden="true" className="h-5 w-5 shrink-0" />
            Completed {formatShortDate(completedAt)}, {formatTime(completedAt)} WIB
          </li>
        )}
        {duration && (
          <li className="flex items-start gap-2">
            <MdTimer aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
            Took {duration}
          </li>
        )}
      </ul>
    </li>
  );
}
