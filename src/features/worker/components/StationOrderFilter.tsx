import { MdSearch } from "react-icons/md";
import type { StationProcessesQuery, StationProcessStatus } from "../types/worker.types";

export type StationFilterValues = Pick<StationProcessesQuery, "status" | "sortBy" | "order"> & { search: string };

type StationOrderFilterProps = {
  value: StationFilterValues;
  onChange: (patch: Partial<StationFilterValues>) => void;
};

const STATUS_TABS: { label: string; status?: StationProcessStatus }[] = [
  { label: "All" },
  { label: "Waiting", status: "WAITING" },
  { label: "In Progress", status: "IN_PROGRESS" },
  { label: "Bypass", status: "BYPASS_REQUESTED" },
];

const SORT_OPTIONS = [
  { label: "Oldest first", value: "createdAt:asc" },
  { label: "Newest first", value: "createdAt:desc" },
  { label: "Order number A-Z", value: "orderNumber:asc" },
  { label: "Order number Z-A", value: "orderNumber:desc" },
];

// nilai option "sortBy:order" dipecah jadi dua query
function parseSort(value: string) {
  const [sortBy, order] = value.split(":");
  return { sortBy, order } as Pick<StationFilterValues, "sortBy" | "order">;
}

function StatusTabs({ value, onChange }: StationOrderFilterProps) {
  return (
    <div role="group" aria-label="Filter by status" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {STATUS_TABS.map(({ label, status }) => (
        <button key={label} type="button" aria-pressed={value.status === status} onClick={() => onChange({ status })} className={`btn min-h-11 ${value.status === status ? "btn-primary" : "bg-accent-soft text-ink-muted"}`}>
          {label}
        </button>
      ))}
    </div>
  );
}

// filter status, cari nomor order & urutan; semuanya diproses di BE
export default function StationOrderFilter({ value, onChange }: StationOrderFilterProps) {
  return (
    <section aria-label="Order filters" className="flex flex-col gap-3">
      <StatusTabs value={value} onChange={onChange} />
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="input min-h-11 w-full text-base sm:text-sm">
          <MdSearch aria-hidden="true" className="h-5 w-5 text-ink-muted" />
          <input type="search" aria-label="Search order number" placeholder="Order number..." value={value.search} onChange={(e) => onChange({ search: e.target.value })} />
        </label>
        <select aria-label="Sort orders" className="select min-h-11 w-full text-base sm:text-sm" value={`${value.sortBy}:${value.order}`} onChange={(e) => onChange(parseSort(e.target.value))}>
          {SORT_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </div>
    </section>
  );
}
