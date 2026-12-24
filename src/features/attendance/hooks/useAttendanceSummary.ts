import { useQuery } from "@tanstack/react-query";
import GetAttendanceSummary from "@/api/attendances/getAttendanceSummary";

export const ATTENDANCE_SUMMARY_KEY = ["attendances", "me", "summary"] as const;

// data kartu identitas, jadwal shift & rekap bulan ini di halaman absensi
export function useAttendanceSummary() {
  return useQuery({
    queryKey: ATTENDANCE_SUMMARY_KEY,
    queryFn: GetAttendanceSummary,
  });
}
