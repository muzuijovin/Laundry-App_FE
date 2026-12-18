import type { StationProcessesQuery, StationProcessesResponse } from "@/features/worker/types/worker.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

// order yang belum selesai di station & outlet worker yang login
export default async function GetStationProcesses(query: StationProcessesQuery) {
  const res = await axiosInstance.get<StationProcessesResponse>("/station-processes", {
    params: { ...query, search: query.search || undefined },
  });
  return { processes: res.data.data, meta: res.data.meta };
}
