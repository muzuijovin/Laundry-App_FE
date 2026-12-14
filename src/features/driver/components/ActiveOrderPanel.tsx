import { MdAccessTime, MdOutlineDirections, MdPhone, MdPlace, MdWhatsapp } from "react-icons/md";
import type { DriverTask } from "../types/driver.types";
import { formatArea, formatSchedule, getRouteUrl, getWhatsAppUrl } from "../utils/driver.util";
import PickupStepper from "./PickupStepper";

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

function AddressCard({ order }: { order: DriverTask["order"] }) {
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
      <p className="flex items-center gap-2 border-t border-line pt-3 text-sm text-ink-muted">
        <MdAccessTime aria-hidden="true" className="h-5 w-5 shrink-0" />
        Pickup schedule: {formatSchedule(order.scheduledPickupAt)}
      </p>
      <a href={getRouteUrl(order.address)} target="_blank" rel="noopener noreferrer" className="btn bg-accent-soft text-accent-text">
        <MdOutlineDirections aria-hidden="true" className="h-5 w-5" /> Open in Maps ({Number(order.distanceKm)} km)
      </a>
    </section>
  );
}

type ActiveOrderPanelProps = { task: DriverTask; isPending: boolean; onComplete: () => void };

// detail tugas aktif + tombol konfirmasi laundry sampai di outlet
export default function ActiveOrderPanel({ task, isPending, onComplete }: ActiveOrderPanelProps) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-xs text-ink-muted">Order Number</p>
        <p className="break-all font-heading text-xl font-bold text-ink">{task.order.orderNumber}</p>
      </div>
      <PickupStepper status={task.order.status} />
      <ContactCard order={task.order} />
      <AddressCard order={task.order} />
      <button type="button" className="btn btn-primary btn-lg" disabled={isPending} onClick={onComplete}>
        {isPending && <span className="loading loading-spinner loading-sm" />}
        Confirm Arrived at Outlet
      </button>
    </div>
  );
}
