import type { ItemCount } from "@/features/worker/types/worker.types";
import { axiosInstance } from "@/lib/axios-instance.lib";

// kirim hasil hitung ulang; BE menolak (422) kalau jumlahnya beda dengan station sebelumnya
export default async function PatchCompleteProcess({ processId, items }: { processId: string; items: ItemCount[] }) {
  await axiosInstance.patch(`/station-processes/${processId}/complete`, { items });
}
