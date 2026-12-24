import { MdAccessTime, MdOutlineDirections, MdPhone, MdPlace, MdWhatsapp } from "react-icons/md";
import type { DriverTask } from "../types/driver.types";
import { formatArea, formatSchedule, getRouteUrl, getWhatsAppUrl } from "../utils/driver.util";
import { TASK_COPY } from "../constants/task-flow";
import TaskStepper from "./TaskStepper";

const cardClass = "flex flex-col gap-3 rounded-box border border-line bg-white p-4 shadow-sm";

function ContactCard({ order }: { order: DriverTask["order"] }) {
  const { recipientName, phone } = order.address;
  return (
    <section aria-label="Customer" className={cardClass}>
      <div>
        <h2 className="text-lg font-bold text-ink">{order.customer.fullName}</h2>
        <p className="text-sm text-ink-muted">Contact: {recipientName} · {phone}</p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <a href={`tel:${phone}`} className="btn bg-accent-soft text-accent-text">
          <MdPhone aria-hidden="true" className="h-5 w-5" /> Call
        </a>
        <a href={getWhatsAppUrl(phone)} target="_blank" rel="noopener noreferrer" className="btn bg-success-soft text-success-text">
          <MdWhatsapp aria-hidden="true" className="h-5 w-5" /> WhatsApp
        </a>
      </div>
    </section>
  );
}

function AddressCard({ task: { order, type } }: { task: DriverTask }) {
  return (
    <section aria-label="Customer address" className={cardClass}>
      <div className="flex gap-2">
        <MdPlace aria-hidden="true" className="h-6 w-6 shrink-0 text-primary" />
        <div>
          <p className="text-xs text-ink-muted">Customer Address</p>
          <p className="font-semibold text-ink">{order.address.addressLine}</p>
          <p className="text-sm text-ink-muted">{formatArea(order.address)}</p>
        </div>
      </div>
      {/* jadwal pickup tidak relevan saat mengantar */}
      {type === "PICKUP" && (
        <p className="flex items-center gap-2 border-t border-line pt-3 text-sm text-ink-muted">
          <MdAccessTime aria-hidden="true" className="h-5 w-5 shrink-0" />
          Pickup schedule: {formatSchedule(order.scheduledPickupAt)}
        </p>
      )}
      <a href={getRouteUrl(order.address)} target="_blank" rel="noopener noreferrer" className="btn bg-accent-soft text-accent-text">
        <MdOutlineDirections aria-hidden="true" className="h-5 w-5" /> Open in Maps ({Number(order.distanceKm)} km)
      </a>
    </section>
  );
}

type ActiveOrderPanelProps = { task: DriverTask; isPending: boolean; onComplete: () => void };

// detail tugas aktif + tombol konfirmasi laundry sampai di outlet / customer
export default function ActiveOrderPanel({ task, isPending, onComplete }: ActiveOrderPanelProps) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-xs text-ink-muted">{task.type === "PICKUP" ? "Pickup" : "Delivery"} · Order Number</p>
        <p className="break-all font-heading text-xl font-bold text-ink">{task.order.orderNumber}</p>
      </div>
      <TaskStepper type={task.type} status={task.order.status} />
      <ContactCard order={task.order} />
      <AddressCard task={task} />
      <button type="button" className="btn btn-primary btn-lg" disabled={isPending} onClick={onComplete}>
        {isPending && <span className="loading loading-spinner loading-sm" />}
        {TASK_COPY[task.type].completeLabel}
      </button>
    </div>
  );
}
