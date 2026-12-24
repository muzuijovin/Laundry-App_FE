import type { IconType } from "react-icons";
import { MdLocalShipping, MdShoppingBag } from "react-icons/md";
import { useRequestCounts } from "../hooks/useRequestCounts";
import type { DriverTaskType } from "../types/driver.types";

const TABS: { type: DriverTaskType; label: string; Icon: IconType }[] = [
  { type: "PICKUP", label: "Pickup", Icon: MdShoppingBag },
  { type: "DELIVERY", label: "Delivery", Icon: MdLocalShipping },
];

type RequestTypeTabsProps = { value: DriverTaskType; onChange: (type: DriverTaskType) => void };

// tab besar Pickup / Delivery + jumlah request yang menunggu
export default function RequestTypeTabs({ value, onChange }: RequestTypeTabsProps) {
  const counts = useRequestCounts();

  return (
    <div role="group" aria-label="Request type" className="grid grid-cols-2 gap-3">
      {TABS.map(({ type, label, Icon }) => {
        const isActive = value === type;
        return (
          <button key={type} type="button" aria-pressed={isActive} onClick={() => onChange(type)} className={`btn h-14 gap-2 rounded-box text-base ${isActive ? "btn-primary shadow-md" : "border-transparent bg-accent-soft text-accent-text"}`}>
            <Icon aria-hidden="true" className="h-6 w-6" />
            {label}
            {counts[type] !== undefined && (
              <span className={`min-w-6 rounded-full px-1.5 text-xs font-bold ${isActive ? "bg-white text-primary" : "bg-white/70 text-ink-muted"}`}>{counts[type]}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
