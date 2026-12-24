import { MdSearch, MdSort } from "react-icons/md";
import type { DriverTasksQuery, DriverTaskType } from "../types/driver.types";

export type RequestFilterValues = Pick<DriverTasksQuery, "sortBy" | "order" | "maxDistanceKm"> & { type: DriverTaskType; search: string };

type RequestFilterProps = {
  value: RequestFilterValues;
  onChange: (patch: Partial<RequestFilterValues>) => void;
};

const SORT_OPTIONS = [
  { label: "Oldest request", value: "createdAt:asc" },
  { label: "Newest request", value: "createdAt:desc" },
  { label: "Nearest first", value: "distanceKm:asc" },
  { label: "Farthest first", value: "distanceKm:desc" },
  { label: "Earliest schedule", value: "scheduledPickupAt:asc" },
  { label: "Latest schedule", value: "scheduledPickupAt:desc" },
];

// jarak dihitung dari outlet ke alamat customer; radius layanan outlet maksimal 5 km
const RADIUS_OPTIONS: { label: string; value?: number }[] = [
  { label: "All distances" },
  { label: "< 1 km", value: 1 },
  { label: "< 3 km", value: 3 },
];

// nilai option "sortBy:order" dipecah jadi dua query
function parseSort(value: string) {
  const [sortBy, order] = value.split(":");
  return { sortBy, order } as Pick<RequestFilterValues, "sortBy" | "order">;
}

function RadiusChips({ value, onChange }: { value?: number; onChange: (maxDistanceKm?: number) => void }) {
  return (
    <div role="group" aria-label="Filter by distance from outlet" className="flex flex-wrap gap-2">
      {RADIUS_OPTIONS.map((option) => {
        const isActive = value === option.value;
        return (
          <button key={option.label} type="button" aria-pressed={isActive} onClick={() => onChange(option.value)} className={`btn btn-sm min-h-9 rounded-full ${isActive ? "btn-primary" : "border-line bg-white font-medium text-ink-muted"}`}>
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

// urutan, radius & cari nomor order; semuanya diproses di BE (jenis tugas dipilih lewat tab)
export default function RequestFilter({ value, onChange }: RequestFilterProps) {
  return (
    <section aria-label="Request filters" className="flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="select min-h-11 w-full">
          <MdSort aria-hidden="true" className="h-5 w-5 text-ink-muted" />
          <select aria-label="Sort requests" className="text-base font-semibold text-ink sm:text-sm" value={`${value.sortBy}:${value.order}`} onChange={(e) => onChange(parseSort(e.target.value))}>
            {SORT_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <label className="input min-h-11 w-full">
          <MdSearch aria-hidden="true" className="h-5 w-5 text-ink-muted" />
          <input type="search" aria-label="Search order number" placeholder="Order number..." className="text-base sm:text-sm" value={value.search} onChange={(e) => onChange({ search: e.target.value })} />
        </label>
      </div>
      <RadiusChips value={value.maxDistanceKm} onChange={(maxDistanceKm) => onChange({ maxDistanceKm })} />
    </section>
  );
}
