import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "@/lib/axios-instance.lib";
import type { ApiResponse, Attendance } from "../types/attendance.types";

// sesuai API_PREFIX di BE (/api/v1)
export const ATTENDANCE_PATH = "/api/v1/attendances";

export const TODAY_ATTENDANCE_KEY = ["attendances", "today"] as const;

// data absensi hari ini, null kalau belum clock-in
export function useTodayAttendance() {
  return useQuery({
    queryKey: TODAY_ATTENDANCE_KEY,
    queryFn: async () => {
      const { data } = await axiosInstance.get<ApiResponse<Attendance | null>>(
        `${ATTENDANCE_PATH}/today`,
      );
      return data.data;
    },
  });
}
