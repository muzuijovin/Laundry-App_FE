import { MdSearch } from "react-icons/md";
import type { JobHistoryQuery, Station } from "../types/worker.types";

export type JobFilterValues = Pick<JobHistoryQuery, "station" | "order"> & { search: string; startDate: string; endDate: string };

type JobHistoryFilterProps = {
  value: JobFilterValues;
  dateError?: string;
  onChange: (patch: Partial<JobFilterValues>) => void;
};

// worker bisa pindah station, jadi riwayat station lama tetap bisa dipilih
const STATION_OPTIONS: { label: string; value: Station }[] = [
  { label: "Washing", value: "WASHING" },
  { label: "Ironing", value: "IRONING" },
  { label: "Packing", value: "PACKING" },
];

const inputClass = "min-h-11 w-full text-base sm:text-sm";
const labelClass = "flex min-w-0 flex-col gap-1 text-sm text-ink-muted";

// filter nomor order, station, tanggal selesai & urutan; semuanya diproses di BE
export default function JobHistoryFilter({ value, dateError, onChange }: JobHistoryFilterProps) {
  return (
    <section aria-label="History filters" className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:items-end">
        <label className={`input col-span-2 sm:col-span-4 ${inputClass}`}>
          <MdSearch aria-hidden="true" className="h-5 w-5 text-ink-muted" />
          <input type="search" aria-label="Search order number" placeholder="Order number..." value={value.search} onChange={(e) => onChange({ search: e.target.value })} />
        </label>
        <label className={labelClass}>
          Station
          <select className={`select ${inputClass}`} value={value.station ?? ""} onChange={(e) => onChange({ station: (e.target.value || undefined) as Station | undefined })}>
            <option value="">All stations</option>
            {STATION_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <label className={labelClass}>
          Sort
          <select className={`select ${inputClass}`} value={value.order} onChange={(e) => onChange({ order: e.target.value as JobFilterValues["order"] })}>
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </label>
        <label className={labelClass}>
          Completed from
          <input type="date" className={`input ${inputClass}`} value={value.startDate} onChange={(e) => onChange({ startDate: e.target.value })} />
        </label>
        <label className={labelClass}>
          Completed to
          <input type="date" className={`input ${inputClass}`} value={value.endDate} aria-invalid={!!dateError} aria-describedby={dateError ? "job-date-error" : undefined} onChange={(e) => onChange({ endDate: e.target.value })} />
        </label>
      </div>
      {dateError && <p id="job-date-error" role="alert" className="text-sm text-danger-text">{dateError}</p>}
    </section>
  );
}
