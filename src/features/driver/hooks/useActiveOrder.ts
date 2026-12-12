import { useQuery } from "@tanstack/react-query";
import GetActiveTask from "@/api/driver-tasks/getActiveTask";

export const ACTIVE_TASK_KEY = ["driver-tasks", "active"] as const;

// tugas aktif driver, null kalau tidak ada
export function useActiveOrder() {
  return useQuery({ queryKey: ACTIVE_TASK_KEY, queryFn: GetActiveTask });
}
