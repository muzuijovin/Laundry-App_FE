import { useMutation, useQueryClient } from "@tanstack/react-query";
import { axiosInstance } from "@/lib/axios-instance.lib";
import type { ApiResponse, Attendance } from "../types/attendance.types";
import { ATTENDANCE_PATH, TODAY_ATTENDANCE_KEY } from "./useTodayAttendance";

// mode "in" = POST clock-in, "out" = PATCH clock-out; tanpa body karena waktu & outlet ditentukan server
export function useClockInOut() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (mode: "in" | "out") => {
      const request = mode === "in" ? axiosInstance.post : axiosInstance.patch;
      const { data } = await request<ApiResponse<Attendance>>(
        `${ATTENDANCE_PATH}/clock-${mode}`,
      );
      return data.data;
    },
    // hasil clock-in/out langsung jadi data "today", tanpa fetch ulang
    onSuccess: (attendance) =>
      queryClient.setQueryData(TODAY_ATTENDANCE_KEY, attendance),
  });
}
