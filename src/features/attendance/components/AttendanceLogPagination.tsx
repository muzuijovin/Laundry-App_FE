import Pagination from "@/components/shared/Pagination";
import type { AttendanceLogMeta } from "../types/attendance.types";

type AttendanceLogPaginationProps = {
  meta: AttendanceLogMeta;
  isFetching: boolean;
  onPageChange: (page: number) => void;
};

export default function AttendanceLogPagination({ meta, ...props }: AttendanceLogPaginationProps) {
  return (
    <Pagination
      label="Attendance log pages"
      page={meta.page}
      totalPage={meta.totalPage}
      summary={`${meta.totalAttendances} records`}
      {...props}
    />
  );
}
