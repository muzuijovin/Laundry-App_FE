import type { DriverHistoryQuery, DriverTasksResponse } from "@/features/driver/types/driver.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

// tugas pickup/delivery yang sudah diselesaikan driver yang login
export default async function GetDriverHistory(query: DriverHistoryQuery) {
  const res = await axiosInstance.get<DriverTasksResponse>("/driver-tasks/history", {
    // nilai kosong tidak ikut dikirim
    params: {
      ...query,
      search: query.search || undefined,
      startDate: query.startDate || undefined,
      endDate: query.endDate || undefined,
    },
  });
  return { tasks: res.data.data, meta: res.data.meta };
}
