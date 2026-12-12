import type { ApiResponse } from "@/features/attendance/types/attendance.types";
import type { DriverTask } from "@/features/driver/types/driver.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

// tugas yang sedang dikerjakan driver, null kalau tidak ada
export default async function GetActiveTask() {
  const res = await axiosInstance.get<ApiResponse<DriverTask | null>>("/driver-tasks/active");
  return res.data.data;
}
