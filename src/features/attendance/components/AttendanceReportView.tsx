"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { MdErrorOutline } from "react-icons/md";
import { useDebounce } from "use-debounce";
import GetOutlets from "@/api/outlets/getOutlets";
import { ROLES } from "@/constants/roles";
import { useAuthStore } from "@/stores/auth.store";
import { useAttendanceReport } from "../hooks/useAttendanceReport";
import type { AttendanceReportQuery } from "../types/attendance.types";
import { getErrorMessage } from "../utils/attendance.util";
import AttendanceLogPagination from "./AttendanceLogPagination";
import AttendanceReportFilter, { type ReportFilterValues } from "./AttendanceReportFilter";
import AttendanceReportTable from "./AttendanceReportTable";

const PAGE_SIZE = 10;
const INITIAL_FILTER: ReportFilterValues = { search: "", startDate: "", endDate: "", outletId: "", order: "desc" };

// sama dengan aturan BE: tanggal akhir tidak boleh sebelum tanggal awal
function getDateError({ startDate, endDate }: ReportFilterValues) {
  if (startDate && endDate && endDate < startDate) return "End date cannot be before start date";
  return undefined;
}

// daftar outlet hanya diambil untuk SUPER_ADMIN (outlet admin dikunci ke outlet nya di BE)
function useOutletOptions(enabled: boolean) {
  const { data } = useQuery({ queryKey: ["outlets"], queryFn: GetOutlets, enabled });
  return enabled ? ((data ?? []) as { id: string; name: string }[]) : undefined;
}

// halaman laporan absensi karyawan untuk outlet admin & super admin
export default function AttendanceReportView() {
  const isSuperAdmin = useAuthStore((state) => state.role) === ROLES.SUPER_ADMIN;
  const outlets = useOutletOptions(isSuperAdmin);
  const [filter, setFilter] = useState(INITIAL_FILTER);
  const [page, setPage] = useState(1);
  // ketik nama ditunggu 400ms dulu supaya tidak request tiap huruf
  const [search] = useDebounce(filter.search, 400);
  const dateError = getDateError(filter);

  const query: AttendanceReportQuery = { ...filter, search, page, limit: PAGE_SIZE };
  const { data, isPending, isError, error, isFetching } = useAttendanceReport(query, !dateError);

  // filter berubah -> kembali ke halaman 1
  const changeFilter = (patch: Partial<ReportFilterValues>) => {
    setFilter((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-4">
      <AttendanceReportFilter value={filter} onChange={changeFilter} outlets={outlets} dateError={dateError} />
      {isPending && !dateError && <span className="loading loading-spinner loading-md mx-auto block text-primary" />}
      {isError && (
        <p role="alert" className="flex gap-2 rounded-box bg-danger-soft px-4 py-3 text-sm text-danger-text">
          <MdErrorOutline aria-hidden="true" className="h-5 w-5 shrink-0" />
          {getErrorMessage(error)}
        </p>
      )}
      {data && <AttendanceReportTable items={data.items} />}
      {data && <AttendanceLogPagination meta={data.meta} isFetching={isFetching} onPageChange={setPage} />}
    </div>
  );
}
