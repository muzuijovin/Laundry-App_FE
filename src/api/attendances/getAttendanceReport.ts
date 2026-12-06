import type {
  AttendanceReportQuery,
  AttendanceReportResponse,
} from "@/features/attendance/types/attendance.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

// laporan absensi semua karyawan (admin); filter & pagination diproses di BE
export default async function GetAttendanceReport(query: AttendanceReportQuery) {
  const res = await axiosInstance.get<AttendanceReportResponse>("/attendances", {
    // nilai kosong tidak ikut dikirim
    params: {
      ...query,
      search: query.search || undefined,
      outletId: query.outletId || undefined,
      startDate: query.startDate || undefined,
      endDate: query.endDate || undefined,
    },
  });
  return { items: res.data.data, meta: res.data.meta };
}
