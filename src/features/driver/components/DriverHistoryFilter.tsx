import { MdSearch } from "react-icons/md";
import type { DriverHistoryQuery } from "../types/driver.types";
import TaskTypeTabs from "./TaskTypeTabs";

export type HistoryFilterValues = Pick<DriverHistoryQuery, "type" | "order"> & { search: string; startDate: string; endDate: string };

type DriverHistoryFilterProps = {
  value: HistoryFilterValues;
  dateError?: string;
  onChange: (patch: Partial<HistoryFilterValues>) => void;
};

const inputClass = "min-h-11 w-full text-base sm:text-sm";
const labelClass = "flex min-w-0 flex-col gap-1 text-sm text-ink-muted";

// filter jenis, nomor order, tanggal selesai & urutan; semuanya diproses di BE
export default function DriverHistoryFilter({ value, dateError, onChange }: DriverHistoryFilterProps) {
  return (
    <section aria-label="History filters" className="flex flex-col gap-3">
      <TaskTypeTabs value={value.type} onChange={(type) => onChange({ type })} />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:items-end">
        <label className={`input col-span-2 sm:col-span-4 ${inputClass}`}>
          <MdSearch aria-hidden="true" className="h-5 w-5 text-ink-muted" />
          <input type="search" aria-label="Search order number" placeholder="Order number..." value={value.search} onChange={(e) => onChange({ search: e.target.value })} />
        </label>
        <label className={labelClass}>
          Completed from
          <input type="date" className={`input ${inputClass}`} value={value.startDate} onChange={(e) => onChange({ startDate: e.target.value })} />
        </label>
        <label className={labelClass}>
          Completed to
          <input type="date" className={`input ${inputClass}`} value={value.endDate} aria-invalid={!!dateError} aria-describedby={dateError ? "history-date-error" : undefined} onChange={(e) => onChange({ endDate: e.target.value })} />
        </label>
        <label className={`col-span-2 ${labelClass}`}>
          Sort
          <select className={`select ${inputClass}`} value={value.order} onChange={(e) => onChange({ order: e.target.value as HistoryFilterValues["order"] })}>
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </label>
      </div>
      {dateError && <p id="history-date-error" role="alert" className="text-sm text-danger-text">{dateError}</p>}
    </section>
  );
}
