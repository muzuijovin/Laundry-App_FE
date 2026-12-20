import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import GetStationProcesses from "@/api/station-processes/getStationProcesses";
import PatchCompleteProcess from "@/api/station-processes/patchCompleteProcess";
import PatchStartProcess from "@/api/station-processes/patchStartProcess";
import { STATION_ORDERS_KEY } from "./useStationOrders";

const IN_PROGRESS_KEY = ["station-processes", "in-progress"] as const;

// order yang sedang dikerjakan worker ini, null kalau tidak ada.
// BE belum punya endpoint detail, jadi dicari dari daftar IN_PROGRESS yang isinya cuma milik worker sendiri
export function useProcessDetail(orderId: string) {
  return useQuery({
    queryKey: IN_PROGRESS_KEY,
    queryFn: () => GetStationProcesses({ page: 1, limit: 100, status: "IN_PROGRESS", sortBy: "createdAt", order: "asc" }),
    // selalu dicek ulang saat halaman dibuka: status bisa berubah karena keputusan bypass admin
    staleTime: 0,
    select: ({ processes }) => processes.find((process) => process.order.id === orderId) ?? null,
  });
}

// ambil order; gagal karena keduluan worker lain pun daftarnya tetap diperbarui
export function useStartProcess() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PatchStartProcess,
    onSuccess: () => queryClient.resetQueries({ queryKey: IN_PROGRESS_KEY }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: STATION_ORDERS_KEY }),
  });
}

// selesai di station ini, order pindah ke station berikutnya
export function useCompleteProcess(onFinished: () => void) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PatchCompleteProcess,
    onSuccess: () => {
      // sebelum refetch: form nya dilepas begitu order hilang dari daftar IN_PROGRESS
      onFinished();
      return queryClient.invalidateQueries({ queryKey: ["station-processes"] });
    },
  });
}
