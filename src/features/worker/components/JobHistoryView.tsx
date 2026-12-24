"use client";

import { useState } from "react";
import { useDebounce } from "use-debounce";
import LoadError from "@/components/shared/LoadError";
import Pagination from "@/components/shared/Pagination";
import { useJobHistory } from "../hooks/useJobHistory";
import JobHistoryCard from "./JobHistoryCard";
import JobHistoryFilter, { type JobFilterValues } from "./JobHistoryFilter";

const PAGE_SIZE = 10;
const INITIAL_FILTER: JobFilterValues = { search: "", station: undefined, startDate: "", endDate: "", order: "desc" };

// sama dengan aturan BE: tanggal akhir tidak boleh sebelum tanggal awal
function getDateError({ startDate, endDate }: JobFilterValues) {
  return startDate && endDate && endDate < startDate ? "End date cannot be before start date" : undefined;
}

// bedakan worker yang memang belum punya riwayat dengan filter yang tidak ketemu
function EmptyState({ isFiltered, onReset }: { isFiltered: boolean; onReset: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-box border border-line bg-white p-8 text-center text-sm text-ink-muted">
      <p>{isFiltered ? "No jobs match your filters." : "You haven't completed any job yet."}</p>
      {isFiltered && <button type="button" className="btn btn-primary min-h-11" onClick={onReset}>Clear filters</button>}
    </div>
  );
}

// riwayat job yang sudah diselesaikan worker (SCRUM-58)
export default function JobHistoryView() {
  const [filter, setFilter] = useState(INITIAL_FILTER);
  const [page, setPage] = useState(1);
  const [search] = useDebounce(filter.search, 400);
  const dateError = getDateError(filter);
  const { data, isLoading, error, isFetching, refetch } = useJobHistory({ ...filter, search, page, limit: PAGE_SIZE }, !dateError);
  const isFiltered = !!(filter.station || search || filter.startDate || filter.endDate);

  const changeFilter = (patch: Partial<JobFilterValues>) => {
    setFilter((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-4">
      <JobHistoryFilter value={filter} dateError={dateError} onChange={changeFilter} />
      {error && <LoadError error={error} isRetrying={isFetching} onRetry={() => refetch()} />}
      {isLoading && <span role="status" aria-label="Loading history" className="loading loading-spinner loading-md mx-auto text-primary" />}
      {data?.jobs.length === 0 && <EmptyState isFiltered={isFiltered} onReset={() => changeFilter(INITIAL_FILTER)} />}
      {data && (
        <>
          <ul className="grid gap-4 md:grid-cols-2">
            {data.jobs.map((job) => <JobHistoryCard key={job.id} job={job} />)}
          </ul>
          <Pagination label="History pages" page={data.meta.page} totalPage={data.meta.totalPage} summary={`${data.meta.totalStationProcesses} completed jobs`} isFetching={isFetching} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
