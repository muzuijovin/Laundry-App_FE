import { formatShortDate, formatTime } from "@/features/attendance/utils/attendance.util";
import type { DriverTask } from "../types/driver.types";

type Address = DriverTask["order"]["address"];

// misal "Fri, 11 Dec 2026, 09:30 WIB"
export const formatSchedule = (value: string) => `${formatShortDate(value)}, ${formatTime(value)} WIB`;

export const formatArea = ({ district, city, province }: Address) => [district, city, province].join(", ");

// rute dari posisi driver sekarang ke alamat customer
export const getRouteUrl = ({ latitude, longitude }: Address) =>
  `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

// wa.me butuh kode negara: 0812... / +62812... -> 62812...
export const getWhatsAppUrl = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "").replace(/^0/, "62")}`;
