import type {
  AttendanceLogQuery,
  AttendanceLogResponse,
} from "@/features/attendance/types/attendance.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

// log absensi milik user yang login; filter & pagination diproses di BE
export default async function GetAttendanceLogs(query: AttendanceLogQuery) {
  const res = await axiosInstance.get<AttendanceLogResponse>(
    "/api/v1/attendances/me",
    {
      // tanggal kosong tidak ikut dikirim
      params: {
        ...query,
        startDate: query.startDate || undefined,
        endDate: query.endDate || undefined,
      },
    },
  );
  return { logs: res.data.data, meta: res.data.meta };
}
