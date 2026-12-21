"use client";

import { useState } from "react";
import { useDebounce } from "use-debounce";
import LoadError from "@/components/shared/LoadError";
import Pagination from "@/components/shared/Pagination";
import { useDriverHistory } from "../hooks/useDriverHistory";
import DriverHistoryCard from "./DriverHistoryCard";
import DriverHistoryFilter, { type HistoryFilterValues } from "./DriverHistoryFilter";

const PAGE_SIZE = 10;
const INITIAL_FILTER: HistoryFilterValues = { search: "", type: undefined, startDate: "", endDate: "", order: "desc" };

// sama dengan aturan BE: tanggal akhir tidak boleh sebelum tanggal awal
function getDateError({ startDate, endDate }: HistoryFilterValues) {
  return startDate && endDate && endDate < startDate ? "End date cannot be before start date" : undefined;
}

// bedakan driver yang memang belum punya riwayat dengan filter yang tidak ketemu
function EmptyState({ isFiltered, onReset }: { isFiltered: boolean; onReset: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-box border border-line bg-white p-8 text-center text-sm text-ink-muted">
      <p>{isFiltered ? "No tasks match your filters." : "You haven't completed any pickup or delivery yet."}</p>
      {isFiltered && <button type="button" className="btn btn-primary min-h-11" onClick={onReset}>Clear filters</button>}
    </div>
  );
}

// riwayat pickup & delivery yang sudah diselesaikan driver (SCRUM-46)
export default function DriverHistoryView() {
  const [filter, setFilter] = useState(INITIAL_FILTER);
  const [page, setPage] = useState(1);
  const [search] = useDebounce(filter.search, 400);
  const dateError = getDateError(filter);
  const { data, isLoading, error, isFetching, refetch } = useDriverHistory({ ...filter, search, page, limit: PAGE_SIZE }, !dateError);
  const isFiltered = !!(filter.type || search || filter.startDate || filter.endDate);

  const changeFilter = (patch: Partial<HistoryFilterValues>) => {
    setFilter((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-4">
      <DriverHistoryFilter value={filter} dateError={dateError} onChange={changeFilter} />
      {error && <LoadError error={error} isRetrying={isFetching} onRetry={() => refetch()} />}
      {isLoading && <span role="status" aria-label="Loading history" className="loading loading-spinner loading-md mx-auto text-primary" />}
      {data?.tasks.length === 0 && <EmptyState isFiltered={isFiltered} onReset={() => changeFilter(INITIAL_FILTER)} />}
      {data && (
        <>
          <ul className="grid gap-4 md:grid-cols-2">
            {data.tasks.map((task) => <DriverHistoryCard key={task.id} task={task} />)}
          </ul>
          <Pagination label="History pages" page={data.meta.page} totalPage={data.meta.totalPage} summary={`${data.meta.totalDriverTasks} completed tasks`} isFetching={isFetching} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
