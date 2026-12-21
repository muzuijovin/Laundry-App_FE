import { MdSearch } from "react-icons/md";
import type { DriverTasksQuery } from "../types/driver.types";
import TaskTypeTabs from "./TaskTypeTabs";

export type RequestFilterValues = Pick<DriverTasksQuery, "type" | "sortBy" | "order"> & { search: string };

type RequestFilterProps = {
  value: RequestFilterValues;
  onChange: (patch: Partial<RequestFilterValues>) => void;
};

const SORT_OPTIONS = [
  { label: "Oldest request", value: "createdAt:asc" },
  { label: "Newest request", value: "createdAt:desc" },
  { label: "Earliest schedule", value: "scheduledPickupAt:asc" },
  { label: "Latest schedule", value: "scheduledPickupAt:desc" },
];

// nilai option "sortBy:order" dipecah jadi dua query
function parseSort(value: string) {
  const [sortBy, order] = value.split(":");
  return { sortBy, order } as Pick<RequestFilterValues, "sortBy" | "order">;
}

// filter jenis tugas, cari nomor order & urutan; semuanya diproses di BE
export default function RequestFilter({ value, onChange }: RequestFilterProps) {
  return (
    <section aria-label="Request filters" className="flex flex-col gap-3">
      <TaskTypeTabs value={value.type} onChange={(type) => onChange({ type })} />
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="input w-full">
          <MdSearch aria-hidden="true" className="h-5 w-5 text-ink-muted" />
          <input type="search" aria-label="Search order number" placeholder="Order number..." value={value.search} onChange={(e) => onChange({ search: e.target.value })} />
        </label>
        <select aria-label="Sort requests" className="select w-full" value={`${value.sortBy}:${value.order}`} onChange={(e) => onChange(parseSort(e.target.value))}>
          {SORT_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </div>
    </section>
  );
}
