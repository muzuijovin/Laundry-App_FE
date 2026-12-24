import type { DriverTaskType } from "../types/driver.types";

const TYPE_TABS: { label: string; type?: DriverTaskType }[] = [
  { label: "All" },
  { label: "Pickup", type: "PICKUP" },
  { label: "Delivery", type: "DELIVERY" },
];

type TaskTypeTabsProps = { value?: DriverTaskType; onChange: (type?: DriverTaskType) => void };

// filter jenis tugas (All / Pickup / Delivery) di riwayat tugas driver
export default function TaskTypeTabs({ value, onChange }: TaskTypeTabsProps) {
  return (
    <div role="group" aria-label="Filter by type" className="grid grid-cols-3 gap-2">
      {TYPE_TABS.map(({ label, type }) => (
        <button key={label} type="button" aria-pressed={value === type} onClick={() => onChange(type)} className={`btn min-h-11 ${value === type ? "btn-primary" : "bg-accent-soft text-ink-muted"}`}>
          {label}
        </button>
      ))}
    </div>
  );
}
