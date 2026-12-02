import { useQuery } from "@tanstack/react-query";
import GetTodayAttendance from "@/api/attendances/getTodayAttendance";

export const TODAY_ATTENDANCE_KEY = ["attendances", "today"] as const;

// data absensi hari ini, null kalau belum clock-in
export function useTodayAttendance() {
  return useQuery({
    queryKey: TODAY_ATTENDANCE_KEY,
    queryFn: GetTodayAttendance,
  });
}
