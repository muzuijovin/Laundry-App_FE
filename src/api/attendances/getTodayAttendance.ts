import type {
  ApiResponse,
  Attendance,
} from "@/features/attendance/types/attendance.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

// absensi hari ini milik user yang login, null kalau belum clock-in
export default async function GetTodayAttendance() {
  const res = await axiosInstance.get<ApiResponse<Attendance | null>>(
    "/api/v1/attendances/today",
  );
  return res.data.data;
}
