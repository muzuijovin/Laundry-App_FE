import { useMutation, useQueryClient } from "@tanstack/react-query";
import PatchAcceptTask from "@/api/driver-tasks/patchAcceptTask";
import PatchCompleteTask from "@/api/driver-tasks/patchCompleteTask";
import { ACTIVE_TASK_KEY } from "./useActiveOrder";
import { DRIVER_REQUESTS_KEY } from "./useDriverRequests";

// ambil request pickup / delivery, hasilnya langsung jadi tugas aktif
export function useAcceptTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PatchAcceptTask,
    onSuccess: (task) => queryClient.setQueryData(ACTIVE_TASK_KEY, task),
    // gagal karena keduluan driver lain / masih punya tugas: ambil ulang data terbaru
    onError: () => queryClient.invalidateQueries({ queryKey: ACTIVE_TASK_KEY }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: DRIVER_REQUESTS_KEY }),
  });
}

// tugas selesai (sampai di outlet / customer), driver bebas ambil tugas lagi
export function useCompleteTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PatchCompleteTask,
    onSuccess: () => queryClient.setQueryData(ACTIVE_TASK_KEY, null),
  });
}
