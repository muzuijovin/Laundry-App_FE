"use client";

import { MdSearch, MdStorefront } from "react-icons/md";
import type { AttendanceRole, PunctualityStatus } from "../types/attendance.types";
import { getWibDateKey } from "../utils/attendance.util";

export type ReportFilterValues = {
  search: string;
  startDate: string;
  endDate: string;
  role?: AttendanceRole;
  status?: PunctualityStatus;
  outletId: string;
  order: "asc" | "desc";
};

type Outlet = { id: string; name: string };

type AttendanceReportFilterProps = {
  value: ReportFilterValues;
  onChange: (patch: Partial<ReportFilterValues>) => void;
  // hanya SUPER_ADMIN yang boleh pilih outlet
  outlets?: Outlet[];
  dateError?: string;
};

const ROLE_TABS: { label: string; role?: AttendanceRole }[] = [
  { label: "All Roles" },
  { label: "Driver", role: "DRIVER" },
  { label: "Worker", role: "WORKER" },
];

// preset cepat seperti di Figma: Today / 7 Days / 30 Days (tanggal WIB)
const DATE_PRESETS = [
  { label: "Today", daysAgo: 0 },
  { label: "7 Days", daysAgo: 6 },
  { label: "30 Days", daysAgo: 29 },
];

// filter status ketepatan waktu (diproses di BE)
const STATUS_OPTIONS: { label: string; value: PunctualityStatus }[] = [
  { label: "On time", value: "ON_TIME" },
  { label: "Late", value: "LATE" },
  { label: "Early checkout", value: "EARLY_CHECKOUT" },
];

const fieldLabel = "flex min-w-0 flex-col gap-1 text-sm text-ink-muted";

function OutletSelect({ value, outlets, onChange }: { value: string; outlets: Outlet[]; onChange: AttendanceReportFilterProps["onChange"] }) {
  return (
    <label className={fieldLabel}>
      Outlet
      <span className="relative">
        <MdStorefront aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2" />
        <select className="select w-full pl-9" value={value} onChange={(e) => onChange({ outletId: e.target.value })}>
          <option value="">All outlets</option>
          {outlets.map((outlet) => (
            <option key={outlet.id} value={outlet.id}>{outlet.name}</option>
          ))}
        </select>
      </span>
    </label>
  );
}

function DateRange({ value, onChange, dateError }: Pick<AttendanceReportFilterProps, "value" | "onChange" | "dateError">) {
  const isPreset = (daysAgo: number) => value.startDate === getWibDateKey(daysAgo) && value.endDate === getWibDateKey();
  return (
    <div className="flex min-w-0 flex-col gap-2 md:col-span-2">
      <div className="grid grid-cols-2 gap-3">
        <label className={fieldLabel}>
          From
          <input type="date" className="input w-full" value={value.startDate} onChange={(e) => onChange({ startDate: e.target.value })} />
        </label>
        <label className={fieldLabel}>
          To
          <input type="date" className="input w-full" value={value.endDate} aria-invalid={!!dateError} aria-describedby="report-date-error" onChange={(e) => onChange({ endDate: e.target.value })} />
        </label>
      </div>
      <div className="flex flex-wrap gap-2">
        {DATE_PRESETS.map((preset) => (
          <button key={preset.label} type="button" aria-pressed={isPreset(preset.daysAgo)} onClick={() => onChange({ startDate: getWibDateKey(preset.daysAgo), endDate: getWibDateKey() })} className={`btn btn-xs rounded-full ${isPreset(preset.daysAgo) ? "btn-primary" : "btn-ghost bg-surface-muted"}`}>
            {preset.label}
          </button>
        ))}
      </div>
      {dateError && <p id="report-date-error" role="alert" className="text-sm text-danger-text">{dateError}</p>}
    </div>
  );
}

function RoleTabs({ value, onChange }: { value?: AttendanceRole; onChange: AttendanceReportFilterProps["onChange"] }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm" role="group" aria-label="Filter by role">
      <span className="text-ink-muted">Role:</span>
      {ROLE_TABS.map((tab) => {
        const isActive = tab.role === value;
        return (
          <button key={tab.label} type="button" aria-pressed={isActive} onClick={() => onChange({ role: tab.role })} className={`rounded-full px-3 py-1 font-semibold transition ${isActive ? "bg-primary text-primary-content" : "bg-surface-muted text-ink-muted hover:bg-surface-sunken"}`}>
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

// filter laporan absensi: outlet, nama karyawan, tanggal, role & urutan
// HP 1 kolom, tablet 2 kolom (tanggal satu baris penuh), desktop 4 kolom
export default function AttendanceReportFilter({ value, onChange, outlets, dateError }: AttendanceReportFilterProps) {
  return (
    <section aria-label="Report filters" className="flex flex-col gap-4 rounded-box border border-line bg-white p-4 shadow-sm">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4 xl:items-start">
        {outlets && <OutletSelect value={value.outletId} outlets={outlets} onChange={onChange} />}
        <label className={outlets ? fieldLabel : `${fieldLabel} md:col-span-2 xl:col-span-1`}>
          Search
          <span className="relative">
            <MdSearch aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2" />
            <input type="search" className="input w-full pl-9" placeholder="Employee name..." value={value.search} onChange={(e) => onChange({ search: e.target.value })} />
          </span>
        </label>
        <DateRange value={value} onChange={onChange} dateError={dateError} />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <RoleTabs value={value.role} onChange={onChange} />
        <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-ink-muted">
          Status
          <select className="select select-sm" value={value.status ?? ""} onChange={(e) => onChange({ status: (e.target.value || undefined) as PunctualityStatus | undefined })}>
            <option value="">All status</option>
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-ink-muted">
          Sort
          <select className="select select-sm" value={value.order} onChange={(e) => onChange({ order: e.target.value as ReportFilterValues["order"] })}>
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </label>
        </div>
      </div>
    </section>
  );
}
