import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import GetStationProcesses from "@/api/station-processes/getStationProcesses";
import PatchCompleteProcess from "@/api/station-processes/patchCompleteProcess";
import PatchStartProcess from "@/api/station-processes/patchStartProcess";

const STATION_KEY = ["station-processes"] as const;

const getDetailKey = (orderId: string) => [...STATION_KEY, "detail", orderId];

// BE belum punya endpoint detail, jadi dicari dari daftar: order yang sedang dikerjakan worker ini dulu,
// baru 100 order terbaru di station nya (dibuka dari notifikasi, biasanya masih WAITING)
async function findProcess(orderId: string) {
  const query = { page: 1, limit: 100, sortBy: "createdAt", order: "desc" } as const;

  for (const status of ["IN_PROGRESS", undefined] as const) {
    const { processes } = await GetStationProcesses({ ...query, status });
    const process = processes.find((item) => item.order.id === orderId);
    if (process) return process;
  }

  return null;
}

// null = order nya sudah selesai, diambil worker lain, atau bukan di station ini
export function useProcessDetail(orderId: string) {
  return useQuery({
    queryKey: getDetailKey(orderId),
    queryFn: () => findProcess(orderId),
    // selalu dicek ulang saat halaman dibuka: status bisa berubah karena worker lain / keputusan bypass admin
    staleTime: 0,
  });
}

// ambil order; gagal karena keduluan worker lain pun datanya tetap diperbarui
export function useStartProcess() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PatchStartProcess,
    onSuccess: (process) => queryClient.setQueryData(getDetailKey(process.order.id), process),
    onSettled: () => queryClient.invalidateQueries({ queryKey: STATION_KEY }),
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
      return queryClient.invalidateQueries({ queryKey: STATION_KEY });
    },
  });
}
