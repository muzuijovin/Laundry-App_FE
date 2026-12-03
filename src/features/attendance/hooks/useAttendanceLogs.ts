import { keepPreviousData, useQuery } from "@tanstack/react-query";
import GetAttendanceLogs from "@/api/attendances/getAttendanceLogs";
import type { AttendanceLogQuery } from "../types/attendance.types";

// query ikut jadi key, jadi tiap ganti halaman/filter otomatis fetch ulang
export function useAttendanceLogs(query: AttendanceLogQuery) {
  return useQuery({
    queryKey: ["attendances", "me", query],
    queryFn: () => GetAttendanceLogs(query),
    // data lama tetap tampil selama halaman berikutnya dimuat (tabel tidak berkedip)
    placeholderData: keepPreviousData,
  });
}
