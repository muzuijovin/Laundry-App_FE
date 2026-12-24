import type {
  ApiResponse,
  AttendanceSummaryData,
} from "@/features/attendance/types/attendance.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

// station, outlet, shift & rekap bulan ini milik user yang login
export default async function GetAttendanceSummary() {
  const res = await axiosInstance.get<ApiResponse<AttendanceSummaryData>>(
    "/attendances/me/summary",
  );
  return res.data.data;
}
