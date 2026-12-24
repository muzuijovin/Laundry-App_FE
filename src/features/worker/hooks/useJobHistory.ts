import { keepPreviousData, useQuery } from "@tanstack/react-query";
import GetJobHistory from "@/api/station-processes/getJobHistory";
import type { JobHistoryQuery } from "../types/worker.types";

// enabled=false saat rentang tanggal terbalik, jadi request tidak dikirim
export function useJobHistory(query: JobHistoryQuery, enabled: boolean) {
  return useQuery({
    queryKey: ["station-processes", "history", query],
    queryFn: () => GetJobHistory(query),
    placeholderData: keepPreviousData,
    // selalu diambil ulang saat dibuka, supaya job yang baru selesai langsung kelihatan
    staleTime: 0,
    enabled,
  });
}
