import PutEmployee from '@/api/employees/putEmployee';
import { EmployeeUpdateOutput } from '@/features/admin/validations/employeeUpdateSchema';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function usePutEmployee(employeeId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: EmployeeUpdateOutput) => PutEmployee(data, employeeId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employee', employeeId] });
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.invalidateQueries({ queryKey: ['counts'] });
    },
  });
}
