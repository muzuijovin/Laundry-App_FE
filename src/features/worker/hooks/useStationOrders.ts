import { keepPreviousData, useQuery } from "@tanstack/react-query";
import GetStationProcesses from "@/api/station-processes/getStationProcesses";
import type { StationProcessesQuery } from "../types/worker.types";

export const STATION_ORDERS_KEY = ["station-processes", "list"] as const;

export function useStationOrders(query: StationProcessesQuery) {
  return useQuery({
    queryKey: [...STATION_ORDERS_KEY, query],
    queryFn: () => GetStationProcesses(query),
    placeholderData: keepPreviousData,
    // selalu diambil ulang saat dibuka, supaya order dari notifikasi langsung kelihatan
    staleTime: 0,
    // order baru & yang sudah diambil worker lain ikut terbarui tanpa refresh
    refetchInterval: 30_000,
  });
}
