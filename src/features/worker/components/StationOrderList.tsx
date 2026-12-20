"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDebounce } from "use-debounce";
import Notice from "@/components/shared/Notice";
import Pagination from "@/components/shared/Pagination";
import ClockInNotice from "@/features/attendance/components/ClockInNotice";
import { useTodayAttendance } from "@/features/attendance/hooks/useTodayAttendance";
import { getAttendanceStatus, getErrorMessage } from "@/features/attendance/utils/attendance.util";
import { useStartProcess } from "../hooks/useProcessOrder";
import { useStationOrders } from "../hooks/useStationOrders";
import type { StationProcess } from "../types/worker.types";
import StationOrderCard from "./StationOrderCard";
import StationOrderFilter, { type StationFilterValues } from "./StationOrderFilter";

const PAGE_SIZE = 10;
const INITIAL_FILTER: StationFilterValues = { search: "", status: undefined, sortBy: "createdAt", order: "asc" };

// bedakan station yang memang kosong dengan filter yang tidak ketemu
function EmptyState({ isFiltered, onReset }: { isFiltered: boolean; onReset: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-box border border-line bg-white p-8 text-center text-sm text-ink-muted">
      <p>{isFiltered ? "No orders match your filters." : "No orders at your station right now. New orders will appear here automatically."}</p>
      {isFiltered && <button type="button" className="btn btn-primary" onClick={onReset}>Clear filters</button>}
    </div>
  );
}

// gagal memuat: kasih pesan dari BE + cara coba lagi
function LoadError({ error, isRetrying, onRetry }: { error: unknown; isRetrying: boolean; onRetry: () => void }) {
  return (
    <Notice tone="error">
      <p>{getErrorMessage(error)}</p>
      <button type="button" className="btn mt-2 min-h-11 bg-white text-danger-text" disabled={isRetrying} onClick={onRetry}>Try again</button>
    </Notice>
  );
}

// ambil order lalu buka halaman proses nya; tombolnya baru aktif kalau worker sedang bertugas
function useTakeOrder() {
  const router = useRouter();
  const attendance = useTodayAttendance();
  const start = useStartProcess();
  const status = attendance.isSuccess ? getAttendanceStatus(attendance.data) : null;

  const takeOrder = (process: StationProcess) =>
    start.mutate(process.id, { onSuccess: () => router.push(`/worker/orders/${process.order.id}`) });

  return {
    takeOrder,
    status,
    error: start.error ?? attendance.error,
    isDisabled: status !== "WORKING" || start.isPending,
    startingId: start.isPending ? start.variables : null,
  };
}

// daftar order di station & outlet worker yang login (SCRUM-48)
export default function StationOrderList() {
  const [filter, setFilter] = useState(INITIAL_FILTER);
  const [page, setPage] = useState(1);
  const [search] = useDebounce(filter.search, 400);
  const { data, isPending, error, isFetching, refetch } = useStationOrders({ ...filter, search, page, limit: PAGE_SIZE });
  const { takeOrder, status, error: takeError, isDisabled, startingId } = useTakeOrder();

  const changeFilter = (patch: Partial<StationFilterValues>) => {
    setFilter((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-4">
      {status && status !== "WORKING" && <ClockInNotice isDone={status === "DONE"} attendanceHref="/worker/attendance" />}
      <StationOrderFilter value={filter} onChange={changeFilter} />
      {takeError && <Notice tone="error">{getErrorMessage(takeError)}</Notice>}
      {error && <LoadError error={error} isRetrying={isFetching} onRetry={() => refetch()} />}
      {isPending && <span role="status" aria-label="Loading orders" className="loading loading-spinner loading-md mx-auto text-primary" />}
      {data?.processes.length === 0 && <EmptyState isFiltered={!!(filter.status || search)} onReset={() => changeFilter(INITIAL_FILTER)} />}
      {data && (
        <>
          <ul className="grid gap-4 md:grid-cols-2">
            {data.processes.map((process) => <StationOrderCard key={process.id} process={process} isDisabled={isDisabled} isStarting={startingId === process.id} onStart={takeOrder} />)}
          </ul>
          <Pagination label="Order pages" page={data.meta.page} totalPage={data.meta.totalPage} summary={`${data.meta.totalStationProcesses} orders`} isFetching={isFetching} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
