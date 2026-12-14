import { useMutation, useQueryClient } from "@tanstack/react-query";
import PatchAcceptPickup from "@/api/driver-tasks/patchAcceptPickup";
import PatchCompletePickup from "@/api/driver-tasks/patchCompletePickup";
import { ACTIVE_TASK_KEY } from "./useActiveOrder";
import { DRIVER_REQUESTS_KEY } from "./useDriverRequests";

// ambil request pickup, hasilnya langsung jadi tugas aktif
export function useAcceptPickup() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PatchAcceptPickup,
    onSuccess: (task) => queryClient.setQueryData(ACTIVE_TASK_KEY, task),
    // gagal karena keduluan driver lain / masih punya tugas: ambil ulang data terbaru
    onError: () => queryClient.invalidateQueries({ queryKey: ACTIVE_TASK_KEY }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: DRIVER_REQUESTS_KEY }),
  });
}

// laundry sampai di outlet, driver bebas ambil tugas lagi
export function useCompletePickup() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PatchCompletePickup,
    onSuccess: () => queryClient.setQueryData(ACTIVE_TASK_KEY, null),
  });
}
