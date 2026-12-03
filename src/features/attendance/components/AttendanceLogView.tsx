"use client";

import { useState } from "react";
import { MdErrorOutline } from "react-icons/md";
import { useAttendanceLogs } from "../hooks/useAttendanceLogs";
import type { AttendanceLogFilterValues } from "../schemas/attendance-log-filter.schema";
import type { AttendanceLogQuery } from "../types/attendance.types";
import { getErrorMessage } from "../utils/attendance.util";
import AttendanceLogFilter from "./AttendanceLogFilter";
import AttendanceLogList from "./AttendanceLogList";
import AttendanceLogPagination from "./AttendanceLogPagination";

const INITIAL_QUERY: AttendanceLogQuery = {
  page: 1,
  limit: 10,
  startDate: "",
  endDate: "",
  order: "desc",
};

// halaman log absensi pribadi driver & worker (own attendance log)
export default function AttendanceLogView() {
  const [query, setQuery] = useState(INITIAL_QUERY);
  const { data, isPending, isError, error, isFetching } =
    useAttendanceLogs(query);

  // filter baru selalu mulai lagi dari halaman 1
  const applyFilter = (values: AttendanceLogFilterValues) =>
    setQuery({ ...query, ...values, page: 1 });
  const changePage = (page: number) => setQuery({ ...query, page });

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">
      <AttendanceLogFilter
        defaultValues={{ startDate: "", endDate: "", order: "desc" }}
        onApply={applyFilter}
      />
      {isPending && (
        <span className="loading loading-spinner loading-md mx-auto block text-primary" />
      )}
      {isError && (
        <p
          role="alert"
          className="flex gap-2 rounded-box bg-danger-soft px-4 py-3 text-sm text-danger-text"
        >
          <MdErrorOutline aria-hidden="true" className="h-5 w-5 shrink-0" />
          {getErrorMessage(error)}
        </p>
      )}
      {data && <AttendanceLogList logs={data.logs} />}
      {data && (
        <AttendanceLogPagination
          meta={data.meta}
          isFetching={isFetching}
          onPageChange={changePage}
        />
      )}
    </div>
  );
}
