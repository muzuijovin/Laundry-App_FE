import type { ApiResponse } from "@/features/attendance/types/attendance.types";
import type { DriverTask } from "@/features/driver/types/driver.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

// ambil request pickup, order jadi ON_THE_WAY_TO_OUTLET
export default async function PatchAcceptPickup(taskId: string) {
  const res = await axiosInstance.patch<ApiResponse<DriverTask>>(`/driver-tasks/${taskId}/accept`);
  return res.data.data;
}
