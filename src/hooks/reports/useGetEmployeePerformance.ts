import GetEmployeePerformance, {
  ReportFilter,
} from '@/api/reports/getEmployeePerformance';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

export default function useGetEmployeePerformance(filter: ReportFilter) {
  return useQuery({
    queryKey: ['employee-performance', filter],
    queryFn: () => GetEmployeePerformance(filter),
    placeholderData: keepPreviousData,
  });
}
