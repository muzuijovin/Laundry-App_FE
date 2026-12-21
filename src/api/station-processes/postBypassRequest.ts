import type { ItemCount } from "@/features/worker/types/worker.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

type BypassRequestBody = { processId: string; reason: string; items: ItemCount[] };

// minta izin outlet admin karena jumlah item memang beda, order menunggu keputusan admin
export default async function PostBypassRequest({ processId, reason, items }: BypassRequestBody) {
  await axiosInstance.post(`/station-processes/${processId}/bypass-requests`, { reason, items });
}
