import { isAxiosError } from "axios";
import type { Attendance, AttendanceStatus } from "../types/attendance.types";

// jam selalu ditampilkan dalam WIB, sama dengan acuan "hari ini" di BE
const TIME_ZONE = "Asia/Jakarta";

export function getAttendanceStatus(
  attendance: Attendance | null | undefined,
): AttendanceStatus {
  if (!attendance) return "NOT_CLOCKED_IN";
  return attendance.clockOutAt ? "DONE" : "WORKING";
}

export function formatTime(value: string | number, withSeconds = false) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    second: withSeconds ? "2-digit" : undefined,
  }).format(new Date(value));
}

export function formatLongDate(value: number) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

// ambil pesan error dari BE ({ message }), fallback ke pesan umum
export function getErrorMessage(error: unknown) {
  if (isAxiosError<{ message?: string }>(error))
    return error.response?.data?.message ?? error.message;
  return "Something went wrong. Please try again.";
}

// tanggal pendek untuk tabel, misal "Wed, 3 Dec 2026"
export function formatShortDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

// tanggal WIB format YYYY-MM-DD (sama dengan format filter BE), mundur `daysAgo` hari
export function getWibDateKey(daysAgo = 0) {
  const date = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(date);
}

// inisial untuk avatar, misal "Budi Pratama" -> "BP"
export function getInitials(fullName: string) {
  const words = fullName.trim().split(/\s+/).slice(0, 2);
  return words.map((word) => word[0]?.toUpperCase() ?? "").join("");
}

// "WASHING" -> "Washing"
export function toTitleCase(value: string) {
  return value.charAt(0) + value.slice(1).toLowerCase();
}

// menit -> "6h 5m" atau "14m" kalau kurang dari 1 jam
export function formatMinutes(totalMinutes: number) {
  const minutes = Math.max(0, Math.floor(totalMinutes));
  const hours = Math.floor(minutes / 60);
  return hours ? `${hours}h ${minutes % 60}m` : `${minutes}m`;
}

const minutesBetween = (start: string, end: number) => Math.max(0, Math.floor((end - new Date(start).getTime()) / 60000));

// jam kerja yang dihitung BE: mulai dari workStartAt, maksimal sampai requiredEndAt (lembur tidak dihitung)
export function getWorkedMinutes(attendance: Attendance, now: number | null) {
  if (attendance.workMinutes !== null) return attendance.workMinutes;
  const start = attendance.workStartAt ?? attendance.clockInAt;
  const end = attendance.clockOutAt ? new Date(attendance.clockOutAt).getTime() : now;
  if (end === null) return null;
  const requiredEnd = attendance.requiredEndAt ? new Date(attendance.requiredEndAt).getTime() : end;
  return minutesBetween(start, Math.min(end, requiredEnd));
}

// total menit yang wajib dikerjakan (durasi shift), null untuk absensi lama tanpa shift
export function getRequiredMinutes({ workStartAt, requiredEndAt }: Attendance) {
  if (!workStartAt || !requiredEndAt) return null;
  return minutesBetween(workStartAt, Date.parse(requiredEndAt));
}

// sisa menit sebelum jam wajib selesai, dibulatkan ke bawah seperti BE; > 0 berarti clock-out sekarang = early checkout
export function getMinutesUntilRequiredEnd({ requiredEndAt }: Attendance, now: number) {
  if (!requiredEndAt) return 0;
  return Math.max(0, Math.floor((Date.parse(requiredEndAt) - now) / 60000));
}

// menit telat kalau clock-in sekarang, dibanding jam mulai shift hari ini ("HH:mm" WIB)
export function getLateMinutesNow(startTime: string, now: number) {
  const shiftStart = Date.parse(`${getWibDateKey()}T${startTime}:00+07:00`);
  return Math.max(0, Math.floor((now - shiftStart) / 60000));
}

// "December 2026"
export function formatMonthYear(value: number) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, month: "long", year: "numeric" }).format(new Date(value));
}

// label hari di riwayat singkat: "Today", "Yesterday · Sun, 23 Dec", atau "Sat, 22 Dec"
export function formatLogDay(attendanceDate: string) {
  const dateKey = attendanceDate.slice(0, 10);
  if (dateKey === getWibDateKey()) return "Today";
  const label = new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, weekday: "short", day: "numeric", month: "short" }).format(new Date(attendanceDate));
  return dateKey === getWibDateKey(1) ? `Yesterday · ${label}` : label;
}
