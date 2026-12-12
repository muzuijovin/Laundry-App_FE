import { keepPreviousData, useQuery } from "@tanstack/react-query";
import GetDriverTasks from "@/api/driver-tasks/getDriverTasks";
import type { DriverTasksQuery } from "../types/driver.types";

export const DRIVER_REQUESTS_KEY = ["driver-tasks", "requests"] as const;

export function useDriverRequests(query: DriverTasksQuery) {
  return useQuery({
    queryKey: [...DRIVER_REQUESTS_KEY, query],
    queryFn: () => GetDriverTasks(query),
    placeholderData: keepPreviousData,
    // request baru & yang sudah diambil driver lain ikut terbarui tanpa refresh
    refetchInterval: 30_000,
  });
}
