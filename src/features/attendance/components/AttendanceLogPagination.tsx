import type { AttendanceLogMeta } from "../types/attendance.types";

type AttendanceLogPaginationProps = {
  meta: AttendanceLogMeta;
  isFetching: boolean;
  onPageChange: (page: number) => void;
};

// pagination server-side: tombol hanya mengubah nomor halaman, data diambil ulang dari BE
export default function AttendanceLogPagination({
  meta,
  isFetching,
  onPageChange,
}: AttendanceLogPaginationProps) {
  const totalPage = Math.max(meta.totalPage, 1);

  return (
    <nav
      aria-label="Attendance log pages"
      className="flex flex-col items-center gap-3 text-sm text-ink-muted sm:flex-row sm:justify-between"
    >
      <p>{meta.totalAttendances} records</p>
      <div className="join">
        <button
          type="button"
          className="btn join-item sm:btn-sm"
          disabled={meta.page <= 1 || isFetching}
          onClick={() => onPageChange(meta.page - 1)}
        >
          Previous
        </button>
        <span
          className="btn join-item pointer-events-none sm:btn-sm"
          aria-current="page"
        >
          Page {meta.page} of {totalPage}
        </span>
        <button
          type="button"
          className="btn join-item sm:btn-sm"
          disabled={meta.page >= totalPage || isFetching}
          onClick={() => onPageChange(meta.page + 1)}
        >
          Next
        </button>
      </div>
    </nav>
  );
}
