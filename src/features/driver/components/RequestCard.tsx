import { MdAccessTime, MdOutlineAssignmentTurnedIn, MdOutlineDirections, MdOutlineNearMe, MdPlace } from "react-icons/md";
import { getInitials } from "@/features/attendance/utils/attendance.util";
import type { DriverTask } from "../types/driver.types";
import { formatArea, formatSchedule, getRouteUrl } from "../utils/driver.util";

type RequestCardProps = {
  task: DriverTask;
  isDisabled: boolean;
  isTaking: boolean;
  onTake: (taskId: string) => void;
};

function CardHeader({ task }: { task: DriverTask }) {
  const isPickup = task.type === "PICKUP";
  return (
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0">
        <p className="text-xs text-ink-muted">Order Number</p>
        <h2 className="break-all font-heading text-lg font-bold text-ink">{task.order.orderNumber}</h2>
      </div>
      <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${isPickup ? "bg-info-soft text-info-text" : "bg-secondary-100 text-secondary-800"}`}>
        {isPickup ? "Pickup" : "Delivery"}
      </span>
    </div>
  );
}

// customer + kontak penerima di alamat (bisa beda dengan pemilik akun)
function CustomerRow({ order }: { order: DriverTask["order"] }) {
  const { recipientName, phone } = order.address;
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-accent-text">
        {getInitials(order.customer.fullName)}
      </span>
      <div className="min-w-0">
        <p className="wrap-break-word font-semibold text-ink">{order.customer.fullName}</p>
        <p className="truncate text-xs text-ink-muted">Contact: {recipientName} · {phone}</p>
      </div>
    </div>
  );
}

// alamat tujuan, jarak dari outlet & waktu: jadwal jemput untuk pickup, waktu request masuk untuk delivery
function AddressBox({ task: { order, type, createdAt } }: { task: DriverTask }) {
  const isPickup = type === "PICKUP";
  return (
    <div className="flex flex-col gap-3 rounded-box bg-surface-muted p-3 text-sm">
      <div className="flex gap-2">
        <MdPlace aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
        <div className="min-w-0">
          <p className="font-semibold text-ink">{order.address.addressLine}</p>
          <p className="text-ink-muted">{formatArea(order.address)}</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-2">
        <span className="flex items-center gap-1 font-bold text-accent-text">
          <MdOutlineNearMe aria-hidden="true" className="h-4 w-4" /> {Number(order.distanceKm)} km from outlet
        </span>
        <span className="flex items-center gap-1 text-success-text">
          <MdAccessTime aria-hidden="true" className="h-4 w-4 shrink-0" />
          {isPickup ? formatSchedule(order.scheduledPickupAt) : `Requested ${formatSchedule(createdAt)}`}
        </span>
      </div>
    </div>
  );
}

// satu request; tombol ambil nonaktif kalau driver punya order aktif / belum clock-in
export default function RequestCard({ task, isDisabled, isTaking, onTake }: RequestCardProps) {
  return (
    <li className="flex min-w-0 flex-col gap-4 rounded-box border border-line bg-white p-4 shadow-sm">
      <CardHeader task={task} />
      <CustomerRow order={task.order} />
      <AddressBox task={task} />
      <div className="mt-auto flex gap-3">
        <a href={getRouteUrl(task.order.address)} target="_blank" rel="noopener noreferrer" aria-label={`Route to ${task.order.orderNumber} in Google Maps`} className="btn h-12 bg-accent-soft text-accent-text">
          <MdOutlineDirections aria-hidden="true" className="h-5 w-5" /> Route
        </a>
        <button type="button" className="btn btn-primary h-12 flex-1 text-base" disabled={isDisabled} onClick={() => onTake(task.id)}>
          {isTaking ? <span className="loading loading-spinner loading-sm" /> : <MdOutlineAssignmentTurnedIn aria-hidden="true" className="h-5 w-5" />}
          Take Order
        </button>
      </div>
    </li>
  );
}
