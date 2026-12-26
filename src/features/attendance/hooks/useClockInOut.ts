import { useMutation, useQueryClient } from "@tanstack/react-query";
import PatchClockOut from "@/api/attendances/patchClockOut";
import PostClockIn from "@/api/attendances/postClockIn";
import { TODAY_ATTENDANCE_KEY } from "./useTodayAttendance";

// mode "in" = clock-in, "out" = clock-out
export function useClockInOut() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (mode: "in" | "out") =>
      mode === "in" ? PostClockIn() : PatchClockOut(),
    // hasil clock-in/out langsung jadi data "today", tanpa fetch ulang;
    // rekap bulan ini & riwayat singkat (key ["attendances", "me", ...]) diambil ulang
    onSuccess: (attendance) => {
      queryClient.setQueryData(TODAY_ATTENDANCE_KEY, attendance);
      queryClient.invalidateQueries({ queryKey: ["attendances", "me"] });
    },
  });
}
