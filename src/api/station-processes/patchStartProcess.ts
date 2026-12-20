import type { ApiResponse } from "@/features/attendance/types/attendance.types";
import type { StationProcess } from "@/features/worker/types/worker.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

// worker ambil order di station nya, status jadi IN_PROGRESS
export default async function PatchStartProcess(processId: string) {
  const res = await axiosInstance.patch<ApiResponse<StationProcess>>(`/station-processes/${processId}/start`);
  return res.data.data;
}
