"use client";

import { useState } from "react";
import { useDebounce } from "use-debounce";
import Notice from "@/components/shared/Notice";
import Pagination from "@/components/shared/Pagination";
import { getErrorMessage } from "@/features/attendance/utils/attendance.util";
import { useStationOrders } from "../hooks/useStationOrders";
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

// daftar order di station & outlet worker yang login (SCRUM-48)
export default function StationOrderList() {
  const [filter, setFilter] = useState(INITIAL_FILTER);
  const [page, setPage] = useState(1);
  const [search] = useDebounce(filter.search, 400);
  const { data, isPending, error, isFetching, refetch } = useStationOrders({ ...filter, search, page, limit: PAGE_SIZE });

  const changeFilter = (patch: Partial<StationFilterValues>) => {
    setFilter((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-4">
      <StationOrderFilter value={filter} onChange={changeFilter} />
      {error && <LoadError error={error} isRetrying={isFetching} onRetry={() => refetch()} />}
      {isPending && <span role="status" aria-label="Loading orders" className="loading loading-spinner loading-md mx-auto text-primary" />}
      {data?.processes.length === 0 && <EmptyState isFiltered={!!(filter.status || search)} onReset={() => changeFilter(INITIAL_FILTER)} />}
      {data && (
        <>
          <ul className="grid gap-4 md:grid-cols-2">
            {data.processes.map((process) => <StationOrderCard key={process.id} process={process} />)}
          </ul>
          <Pagination label="Order pages" page={data.meta.page} totalPage={data.meta.totalPage} summary={`${data.meta.totalStationProcesses} orders`} isFetching={isFetching} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
