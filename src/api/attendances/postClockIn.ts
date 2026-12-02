import type {
  ApiResponse,
  Attendance,
} from "@/features/attendance/types/attendance.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

// tanpa body: waktu & outlet ditentukan server
export default async function PostClockIn() {
  const res = await axiosInstance.post<ApiResponse<Attendance>>(
    "/api/v1/attendances/clock-in",
  );
  return res.data.data;
}
