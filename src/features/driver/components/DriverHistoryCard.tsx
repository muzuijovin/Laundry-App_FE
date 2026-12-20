import { MdCheckCircleOutline, MdPlace, MdTimer } from "react-icons/md";
import { formatMinutes } from "@/features/attendance/utils/attendance.util";
import type { DriverTask } from "../types/driver.types";
import { formatArea, formatSchedule } from "../utils/driver.util";

// lama pengerjaan dari ambil order sampai selesai
function getDuration({ acceptedAt, completedAt }: DriverTask) {
  if (!acceptedAt || !completedAt) return null;
  return formatMinutes((Date.parse(completedAt) - Date.parse(acceptedAt)) / 60_000);
}

// satu tugas yang sudah selesai
export default function DriverHistoryCard({ task }: { task: DriverTask }) {
  const { order, type, completedAt } = task;
  const duration = getDuration(task);

  return (
    <li className="flex min-w-0 flex-col gap-3 rounded-box border border-line bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs text-ink-muted">Order Number</p>
          <h2 className="break-all text-lg font-bold text-ink">{order.orderNumber}</h2>
        </div>
        <span className="shrink-0 rounded-full bg-info-soft px-2.5 py-1 text-xs font-semibold text-info-text">{type === "PICKUP" ? "Pickup" : "Delivery"}</span>
      </div>
      <p className="wrap-break-word font-semibold text-ink">{order.customer.fullName}</p>
      <ul className="mt-auto flex flex-col gap-2 rounded-box bg-surface-muted p-3 text-sm text-ink-muted">
        <li className="flex items-start gap-2">
          <MdPlace aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
          <span className="min-w-0 wrap-break-word">{order.address.addressLine}, {formatArea(order.address)} ({Number(order.distanceKm)} km)</span>
        </li>
        {completedAt && (
          <li className="flex items-start gap-2 text-success-text">
            <MdCheckCircleOutline aria-hidden="true" className="h-5 w-5 shrink-0" />
            Completed {formatSchedule(completedAt)}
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
