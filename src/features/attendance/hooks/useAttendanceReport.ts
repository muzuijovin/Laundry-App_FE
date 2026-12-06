import { keepPreviousData, useQuery } from "@tanstack/react-query";
import GetAttendanceReport from "@/api/attendances/getAttendanceReport";
import type { AttendanceReportQuery } from "../types/attendance.types";

// enabled=false saat filter tidak valid (mis. tanggal terbalik), jadi request tidak dikirim
export function useAttendanceReport(query: AttendanceReportQuery, enabled: boolean) {
  return useQuery({
    queryKey: ["attendances", "report", query],
    queryFn: () => GetAttendanceReport(query),
    placeholderData: keepPreviousData,
    enabled,
  });
}
