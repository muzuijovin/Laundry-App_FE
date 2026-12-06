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

// durasi kerja, misal "7h 45m"; kalau belum clock-out dihitung sampai sekarang
export function formatDuration(startAt: string, endAt: string | number) {
  const totalMinutes = Math.max(
    0,
    Math.floor(
      (new Date(endAt).getTime() - new Date(startAt).getTime()) / 60000,
    ),
  );
  return `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`;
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
