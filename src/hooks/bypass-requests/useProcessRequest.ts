import {
  ApproveBypassRequest,
  RejectBypassRequest,
} from '@/api/bypass-requests/processRequest';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useApproveRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ApproveBypassRequest,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['bypass-requests'] }),
  });
}

export function useRejectRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: RejectBypassRequest,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['bypass-requests'] }),
  });
}
