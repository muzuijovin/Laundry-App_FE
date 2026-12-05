import GetEmployeeDetail from '@/api/employees/getEmployeeDetail';
import { useQuery } from '@tanstack/react-query';

export default function useGetEmployeeDetail(employeeId: string) {
  return useQuery({
    queryKey: ['employee', employeeId],
    queryFn: () => GetEmployeeDetail(employeeId),
    enabled: !!employeeId,
  });
}
