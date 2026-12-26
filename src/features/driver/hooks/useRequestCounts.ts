import { useQuery } from "@tanstack/react-query";
import GetDriverTasks from "@/api/driver-tasks/getDriverTasks";
import type { DriverTaskType } from "../types/driver.types";
import { DRIVER_REQUESTS_KEY } from "./useDriverRequests";

// cukup 1 baris per jenis, yang dipakai cuma total dari meta (dihitung BE)
function useTypeCount(type: DriverTaskType) {
  return useQuery({
    queryKey: [...DRIVER_REQUESTS_KEY, "count", type],
    queryFn: () => GetDriverTasks({ page: 1, limit: 1, type, sortBy: "createdAt", order: "asc" }),
    select: (data) => data.meta.totalDriverTasks,
    refetchInterval: 30_000,
  });
}

// jumlah request yang belum diambil per jenis, untuk angka di tab Pickup / Delivery
export function useRequestCounts(): Record<DriverTaskType, number | undefined> {
  const pickup = useTypeCount("PICKUP");
  const delivery = useTypeCount("DELIVERY");
  return { PICKUP: pickup.data, DELIVERY: delivery.data };
}
