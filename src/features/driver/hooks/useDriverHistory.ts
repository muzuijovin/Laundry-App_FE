import { keepPreviousData, useQuery } from "@tanstack/react-query";
import GetDriverHistory from "@/api/driver-tasks/getDriverHistory";
import type { DriverHistoryQuery } from "../types/driver.types";

// enabled=false saat rentang tanggal terbalik, jadi request tidak dikirim
export function useDriverHistory(query: DriverHistoryQuery, enabled: boolean) {
  return useQuery({
    queryKey: ["driver-tasks", "history", query],
    queryFn: () => GetDriverHistory(query),
    placeholderData: keepPreviousData,
    // selalu diambil ulang saat dibuka, supaya tugas yang baru selesai langsung kelihatan
    staleTime: 0,
    enabled,
  });
}
