import { MdStorefront } from "react-icons/md";
import type { AttendanceLog } from "../types/attendance.types";
import {
  formatMinutes,
  formatShortDate,
  formatTime,
  getWorkedMinutes,
} from "../utils/attendance.util";
import PunctualityBadges from "./PunctualityBadges";

const HEADERS = ["Date", "Clock In", "Clock Out", "Work Hours", "Status", "Outlet"];

function NotClockedOutBadge() {
  return (
    <span className="whitespace-nowrap rounded-full bg-warning-soft px-2 py-0.5 text-xs font-semibold text-warning-text">
      Not clocked out
    </span>
  );
}

// nilai yang sama dipakai di kartu (HP) & tabel (desktop)
function getLogTexts(log: AttendanceLog) {
  const clockOut = log.clockOutAt;
  return {
    date: formatShortDate(log.attendanceDate),
    clockIn: formatTime(log.clockInAt),
    clockOut: clockOut ? formatTime(clockOut) : null,
    // jam kerja versi BE (mengikuti shift, lembur tidak dihitung), baru ada setelah clock-out
    duration: clockOut ? formatMinutes(getWorkedMinutes(log, null) ?? 0) : "-",
  };
}

function TimeItem({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-ink-muted">{label}</dt>
      <dd className="mt-0.5 font-semibold tabular-nums text-ink">{children}</dd>
    </div>
  );
}

// tampilan HP: satu kartu per hari, tanpa scroll ke samping
function LogCard({ log }: { log: AttendanceLog }) {
  const text = getLogTexts(log);
  return (
    <li className="rounded-box border border-line bg-white p-4 shadow-sm">
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <p className="font-heading font-semibold text-ink">{text.date}</p>
        {text.clockOut ? <PunctualityBadges attendance={log} /> : <NotClockedOutBadge />}
      </div>
      <dl className="grid grid-cols-3 gap-2 text-sm">
        <TimeItem label="Clock In">{text.clockIn}</TimeItem>
        <TimeItem label="Clock Out">{text.clockOut ?? "--:--"}</TimeItem>
        <TimeItem label="Work Hours">{text.duration}</TimeItem>
      </dl>
      <p className="mt-3 flex items-center gap-1.5 border-t border-line pt-3 text-xs text-ink-muted">
        <MdStorefront aria-hidden="true" className="h-4 w-4" />
        {log.outlet.name}
      </p>
    </li>
  );
}

// tampilan desktop: satu baris tabel per hari
function LogRow({ log }: { log: AttendanceLog }) {
  const text = getLogTexts(log);
  return (
    <tr>
      <td className="font-medium text-ink">{text.date}</td>
      <td className="tabular-nums">{text.clockIn}</td>
      <td className="tabular-nums">{text.clockOut ?? <NotClockedOutBadge />}</td>
      <td className="tabular-nums">{text.duration}</td>
      <td>{text.clockOut ? <PunctualityBadges attendance={log} /> : "-"}</td>
      <td>{log.outlet.name}</td>
    </tr>
  );
}

function LogTable({ logs }: { logs: AttendanceLog[] }) {
  return (
    <div className="hidden overflow-x-auto rounded-box border border-line bg-white shadow-sm md:block">
      <table className="table">
        <thead>
          <tr className="text-ink-muted">
            {HEADERS.map((header) => (
              <th key={header} scope="col">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-ink-muted">
          {logs.map((log) => (
            <LogRow key={log.id} log={log} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

// riwayat absensi (data per halaman dari BE): kartu di HP, tabel mulai layar md
export default function AttendanceLogList({ logs }: { logs: AttendanceLog[] }) {
  if (logs.length === 0) {
    return (
      <p className="rounded-box border border-line bg-white p-8 text-center text-sm text-ink-muted">
        No attendance records found.
      </p>
    );
  }

  return (
    <>
      <ul className="flex flex-col gap-3 md:hidden">
        {logs.map((log) => (
          <LogCard key={log.id} log={log} />
        ))}
      </ul>
      <LogTable logs={logs} />
    </>
  );
}
