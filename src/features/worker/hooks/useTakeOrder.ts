import { useTodayAttendance } from "@/features/attendance/hooks/useTodayAttendance";
import { getAttendanceStatus } from "@/features/attendance/utils/attendance.util";
import type { StationProcess } from "../types/worker.types";
import { useStartProcess } from "./useProcessOrder";

// ambil order, dipakai di daftar & halaman order; baru bisa kalau worker sedang bertugas
export function useTakeOrder(onTaken?: (process: StationProcess) => void) {
  const attendance = useTodayAttendance();
  const start = useStartProcess();
  const status = attendance.isSuccess ? getAttendanceStatus(attendance.data) : null;

  return {
    takeOrder: (process: StationProcess) => start.mutate(process.id, { onSuccess: () => onTaken?.(process) }),
    status,
    error: start.error ?? attendance.error,
    isDisabled: status !== "WORKING" || start.isPending,
    startingId: start.isPending ? start.variables : null,
  };
}
