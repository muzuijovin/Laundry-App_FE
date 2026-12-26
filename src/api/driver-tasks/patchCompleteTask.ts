import type { ApiResponse } from "@/features/attendance/types/attendance.types";
import type { DriverTask } from "@/features/driver/types/driver.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

// laundry sampai di outlet (pickup) / di customer (delivery)
export default async function PatchCompleteTask(taskId: string) {
  const res = await axiosInstance.patch<ApiResponse<DriverTask>>(`/driver-tasks/${taskId}/complete`);
  return res.data.data;
}
