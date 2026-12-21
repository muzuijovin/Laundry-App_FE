import { MdAccessTime, MdOutlineAssignmentTurnedIn, MdOutlineDirections, MdPlace } from "react-icons/md";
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
  return (
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0">
        <p className="text-xs text-ink-muted">Order Number</p>
        <h2 className="break-all text-lg font-bold text-ink">{task.order.orderNumber}</h2>
      </div>
      <span className="rounded-full bg-info-soft px-2.5 py-1 text-xs font-semibold text-info-text">
        {task.type === "PICKUP" ? "Pickup" : "Delivery"}
      </span>
    </div>
  );
}

function AddressBox({ order }: { order: DriverTask["order"] }) {
  return (
    <div className="flex gap-2 rounded-box bg-surface-muted p-3 text-sm">
      <MdPlace aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
      <div className="min-w-0">
        <p className="font-medium text-ink">{order.address.addressLine}</p>
        <p className="text-ink-muted">{formatArea(order.address)}</p>
        <p className="mt-2 font-semibold text-accent-text">{Number(order.distanceKm)} km from outlet</p>
        <p className="flex items-center gap-1 text-success-text">
          <MdAccessTime aria-hidden="true" className="h-4 w-4 shrink-0" />
          {formatSchedule(order.scheduledPickupAt)}
        </p>
      </div>
    </div>
  );
}

// satu request; tombol ambil nonaktif kalau driver punya order aktif / belum clock-in
export default function RequestCard({ task, isDisabled, isTaking, onTake }: RequestCardProps) {
  const { order } = task;
  // proses antar (delivery) belum didukung BE
  const isPickup = task.type === "PICKUP";

  return (
    <li className="flex min-w-0 flex-col gap-3 rounded-box border border-line bg-white p-4 shadow-sm">
      <CardHeader task={task} />
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-bold text-accent-text">
          {getInitials(order.customer.fullName)}
        </span>
        <p className="min-w-0 wrap-break-word font-semibold text-ink">{order.customer.fullName}</p>
      </div>
      <AddressBox order={order} />
      <div className="mt-auto flex gap-2">
        <a href={getRouteUrl(order.address)} target="_blank" rel="noopener noreferrer" className="btn bg-accent-soft text-accent-text">
          <MdOutlineDirections aria-hidden="true" className="h-5 w-5" /> Route
        </a>
        <button type="button" className="btn btn-primary flex-1" disabled={isDisabled || !isPickup} onClick={() => onTake(task.id)}>
          {isTaking ? <span className="loading loading-spinner loading-sm" /> : <MdOutlineAssignmentTurnedIn aria-hidden="true" className="h-5 w-5" />}
          {isPickup ? "Take Order" : "Not available yet"}
        </button>
      </div>
    </li>
  );
}
