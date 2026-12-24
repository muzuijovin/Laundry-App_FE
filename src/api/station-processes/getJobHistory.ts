import type { JobHistoryQuery, JobHistoryResponse } from "@/features/worker/types/worker.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

// job yang sudah diselesaikan worker yang login; filter & pagination diproses di BE
export default async function GetJobHistory(query: JobHistoryQuery) {
  const res = await axiosInstance.get<JobHistoryResponse>("/station-processes/history", {
    // nilai kosong tidak ikut dikirim
    params: {
      ...query,
      search: query.search || undefined,
      startDate: query.startDate || undefined,
      endDate: query.endDate || undefined,
    },
  });
  return { jobs: res.data.data, meta: res.data.meta };
}
