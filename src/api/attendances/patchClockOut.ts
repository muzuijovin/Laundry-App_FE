import type {
  ApiResponse,
  Attendance,
} from "@/features/attendance/types/attendance.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

// tanpa body: waktu ditentukan server
export default async function PatchClockOut() {
  const res = await axiosInstance.patch<ApiResponse<Attendance>>(
    "/api/v1/attendances/clock-out",
  );
  return res.data.data;
}
