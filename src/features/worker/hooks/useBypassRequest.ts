import { useMutation, useQueryClient } from "@tanstack/react-query";
import PostBypassRequest from "@/api/station-processes/postBypassRequest";

export function useBypassRequest(onFinished: () => void) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: PostBypassRequest,
    onSuccess: () => {
      // sebelum refetch: form nya dilepas begitu order hilang dari daftar IN_PROGRESS
      onFinished();
      return queryClient.invalidateQueries({ queryKey: ["station-processes"] });
    },
  });
}
