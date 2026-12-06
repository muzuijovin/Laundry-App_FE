import type { AttendanceReportItem } from "../types/attendance.types";
import {
  formatDuration,
  formatShortDate,
  formatTime,
  getInitials,
  toTitleCase,
} from "../utils/attendance.util";

const HEADERS = ["Employee", "Role", "Date", "Clock In", "Clock Out", "Duration", "Status"];

// teks yang sama dipakai kartu (HP) & tabel (desktop)
function getRowTexts(item: AttendanceReportItem) {
  const { user, station } = item.employee;
  const clockOut = item.clockOutAt;
  return {
    name: user.fullName,
    email: user.email,
    role: station ? `${toTitleCase(station)} ${toTitleCase(user.role)}` : toTitleCase(user.role),
    date: formatShortDate(item.attendanceDate),
    clockIn: formatTime(item.clockInAt),
    clockOut: clockOut ? formatTime(clockOut) : null,
    duration: clockOut ? formatDuration(item.clockInAt, clockOut) : "-",
  };
}

type RowTexts = ReturnType<typeof getRowTexts>;

function EmployeeCell({ text }: { text: RowTexts }) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-bold text-accent-text">
        {getInitials(text.name)}
      </span>
      <span className="min-w-0">
        <span className="block truncate font-semibold text-ink">{text.name}</span>
        <span className="block truncate text-xs text-ink-muted">{text.email}</span>
      </span>
    </div>
  );
}

function RoleBadge({ label }: { label: string }) {
  return <span className="whitespace-nowrap rounded-full bg-info-soft px-2.5 py-1 text-xs font-semibold text-info-text">{label}</span>;
}

// tanpa data shift, status hanya: sudah pulang atau masih bekerja
function StatusBadge({ isDone }: { isDone: boolean }) {
  const className = isDone ? "bg-success-soft text-success-text" : "bg-warning-soft text-warning-text";
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${className}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {isDone ? "Completed" : "On duty"}
    </span>
  );
}

function ReportCard({ item }: { item: AttendanceReportItem }) {
  const text = getRowTexts(item);
  return (
    <li className="flex min-w-0 flex-col gap-3 rounded-box border border-line bg-white p-4 shadow-sm">
      <div className="flex min-w-0 items-start justify-between gap-2">
        <EmployeeCell text={text} />
        <StatusBadge isDone={!!text.clockOut} />
      </div>
      <div className="flex flex-wrap items-center gap-2 text-xs text-ink-muted">
        <RoleBadge label={text.role} />
        <span>{text.date}</span>
        <span>· {item.outlet.name}</span>
      </div>
      <dl className="grid grid-cols-3 gap-2 border-t border-line pt-3 text-sm">
        {[["Clock In", text.clockIn], ["Clock Out", text.clockOut ?? "--:--"], ["Duration", text.duration]].map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-ink-muted">{label}</dt>
            <dd className="mt-0.5 font-semibold tabular-nums text-ink">{value}</dd>
          </div>
        ))}
      </dl>
    </li>
  );
}

function ReportRow({ item }: { item: AttendanceReportItem }) {
  const text = getRowTexts(item);
  return (
    <tr>
      <td><EmployeeCell text={text} /></td>
      <td><RoleBadge label={text.role} /></td>
      <td className="whitespace-nowrap">{text.date}</td>
      <td className="tabular-nums">{text.clockIn}</td>
      <td className="tabular-nums">{text.clockOut ?? <span className="italic">On duty</span>}</td>
      <td className="tabular-nums font-semibold text-ink">{text.duration}</td>
      <td><StatusBadge isDone={!!text.clockOut} /></td>
    </tr>
  );
}

// laporan absensi (data per halaman dari BE): kartu di HP & tablet (2 kolom di md), tabel mulai layar xl
export default function AttendanceReportTable({ items }: { items: AttendanceReportItem[] }) {
  if (items.length === 0) {
    return <p className="rounded-box border border-line bg-white p-8 text-center text-sm text-ink-muted">No attendance records match these filters.</p>;
  }

  return (
    <>
      <ul className="grid gap-3 md:grid-cols-2 xl:hidden">
        {items.map((item) => <ReportCard key={item.id} item={item} />)}
      </ul>
      <div className="hidden overflow-x-auto rounded-box border border-line bg-white shadow-sm xl:block">
        <table className="table">
          <thead className="bg-surface-muted">
            <tr className="text-xs uppercase tracking-wide text-ink-muted">
              {HEADERS.map((header) => <th key={header} scope="col">{header}</th>)}
            </tr>
          </thead>
          <tbody className="text-ink-muted">
            {items.map((item) => <ReportRow key={item.id} item={item} />)}
          </tbody>
        </table>
      </div>
    </>
  );
}
