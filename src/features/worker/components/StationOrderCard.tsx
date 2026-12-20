import Link from "next/link";
import { MdAccessTime, MdCheckroom, MdOutlineScale } from "react-icons/md";
import { formatShortDate, formatTime, toTitleCase } from "@/features/attendance/utils/attendance.util";
import type { StationProcess, StationProcessStatus } from "../types/worker.types";

const STATUS_BADGE: Record<StationProcessStatus, { label: string; className: string }> = {
  WAITING: { label: "Waiting", className: "bg-accent-soft text-accent-text" },
  IN_PROGRESS: { label: "In progress", className: "bg-success-soft text-success-text" },
  BYPASS_REQUESTED: { label: "Waiting for bypass", className: "bg-warning-soft text-warning-text" },
};

function CardHeader({ process }: { process: StationProcess }) {
  const badge = STATUS_BADGE[process.status];
  return (
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0">
        <p className="text-xs text-ink-muted">{toTitleCase(process.station)} station</p>
        <h2 className="break-all text-lg font-bold text-ink">{process.order.orderNumber}</h2>
      </div>
      <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${badge.className}`}>{badge.label}</span>
    </div>
  );
}

type StationOrderCardProps = {
  process: StationProcess;
  isDisabled: boolean;
  isStarting: boolean;
  onStart: (process: StationProcess) => void;
};

// WAITING: ambil order, IN_PROGRESS: lanjutkan, menunggu bypass: tidak ada aksi.
// di luar jam tugas (belum clock-in / sudah clock-out) keduanya nonaktif
function CardAction({ process, isDisabled, isStarting, onStart }: StationOrderCardProps) {
  const { id, orderNumber } = process.order;
  if (process.status === "BYPASS_REQUESTED") return null;
  if (process.status === "IN_PROGRESS" && !isDisabled) return <Link href={`/worker/orders/${id}`} aria-label={`Continue ${orderNumber}`} className="btn btn-primary min-h-11">Continue</Link>;

  const label = process.status === "IN_PROGRESS" ? "Continue" : "Process";

  return (
    <button type="button" aria-label={`${label} ${orderNumber}`} className="btn btn-primary min-h-11" disabled={isDisabled} onClick={() => onStart(process)}>
      {isStarting && <span className="loading loading-spinner loading-sm" />}
      {label}
    </button>
  );
}

// satu order di station; jumlah item sengaja tidak ada karena worker wajib menghitung ulang
export default function StationOrderCard(props: StationOrderCardProps) {
  const { process } = props;
  const { customer, items, totalWeightKg } = process.order;

  return (
    <li className="flex min-w-0 flex-col gap-3 rounded-box border border-line bg-white p-4 shadow-sm">
      <CardHeader process={process} />
      <p className="wrap-break-word font-semibold text-ink">{customer.fullName}</p>
      <ul className="mt-auto flex flex-col gap-2 rounded-box bg-surface-muted p-3 text-sm text-ink-muted">
        <li className="flex items-start gap-2">
          <MdCheckroom aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
          <span className="min-w-0 wrap-break-word">{items.map(({ laundryItem }) => laundryItem.name).join(", ") || "No items"}</span>
        </li>
        {totalWeightKg && (
          <li className="flex items-center gap-2">
            <MdOutlineScale aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
            {Number(totalWeightKg)} kg
          </li>
        )}
        <li className="flex items-center gap-2">
          <MdAccessTime aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
          Received {formatShortDate(process.createdAt)}, {formatTime(process.createdAt)} WIB
        </li>
      </ul>
      <CardAction {...props} />
    </li>
  );
}
