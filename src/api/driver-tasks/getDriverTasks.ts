import type { DriverTasksQuery, DriverTasksResponse } from "@/features/driver/types/driver.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

// request pickup/delivery yang belum diambil, hanya dari outlet driver yang login
export default async function GetDriverTasks(query: DriverTasksQuery) {
  const res = await axiosInstance.get<DriverTasksResponse>("/driver-tasks", {
    params: { ...query, search: query.search || undefined },
  });
  return { tasks: res.data.data, meta: res.data.meta };
}
