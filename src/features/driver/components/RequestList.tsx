"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDebounce } from "use-debounce";
import Notice from "@/components/shared/Notice";
import Pagination from "@/components/shared/Pagination";
import { useTodayAttendance } from "@/features/attendance/hooks/useTodayAttendance";
import { getAttendanceStatus, getErrorMessage } from "@/features/attendance/utils/attendance.util";
import { useActiveOrder } from "../hooks/useActiveOrder";
import { useDriverRequests } from "../hooks/useDriverRequests";
import { useAcceptTask } from "../hooks/useTaskActions";
import { DriverModeToggle, DriverStatusCard } from "./DriverStatusCard";
import RequestCard from "./RequestCard";
import RequestFilter, { type RequestFilterValues } from "./RequestFilter";
import RequestTypeTabs from "./RequestTypeTabs";

const PAGE_SIZE = 10;
const INITIAL_FILTER: RequestFilterValues = { type: "PICKUP", search: "", sortBy: "createdAt", order: "asc" };

// syarat boleh ambil order: kedua data sudah terbaca, sedang bertugas & tidak punya order aktif
function useTakeEligibility() {
  const active = useActiveOrder();
  const attendance = useTodayAttendance();
  const status = attendance.isSuccess ? getAttendanceStatus(attendance.data) : null;
  const canTake = status === "WORKING" && active.isSuccess && !active.data;

  return { activeTask: active.data, status, canTake, error: active.error ?? attendance.error };
}

// jumlah hasil + penanda daftar ikut diperbarui otomatis (refetch tiap 30 detik di useDriverRequests)
function ResultSummary({ total }: { total: number }) {
  return (
    <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
      <p>Showing <span className="font-semibold text-ink">{total}</span> {total === 1 ? "request" : "requests"} at your outlet</p>
      <span className="flex items-center gap-1 font-semibold text-success-text">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current motion-safe:animate-pulse" /> Live sync
      </span>
    </div>
  );
}

// daftar request pickup/delivery di outlet driver (SCRUM-40)
export default function RequestList() {
  const router = useRouter();
  const [filter, setFilter] = useState(INITIAL_FILTER);
  const [page, setPage] = useState(1);
  const [search] = useDebounce(filter.search, 400);
  const { data, isPending, error, isFetching } = useDriverRequests({ ...filter, search, page, limit: PAGE_SIZE });
  const { activeTask, status, canTake, error: eligibilityError } = useTakeEligibility();
  const accept = useAcceptTask();
  const shownError = accept.error ?? error ?? eligibilityError;

  const changeFilter = (patch: Partial<RequestFilterValues>) => {
    setFilter((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };
  const takeOrder = (taskId: string) => accept.mutate(taskId, { onSuccess: () => router.push("/driver/active-order") });

  return (
    <div className="flex flex-col gap-4">
      <DriverStatusCard status={status} />
      <DriverModeToggle activeTask={activeTask} />
      <RequestTypeTabs value={filter.type} onChange={(type) => changeFilter({ type })} />
      <RequestFilter value={filter} onChange={changeFilter} />
      {shownError && <Notice tone="error">{getErrorMessage(shownError)}</Notice>}
      {isPending && <span className="loading loading-spinner loading-md mx-auto text-primary" />}
      {data && <ResultSummary total={data.meta.totalDriverTasks} />}
      {data?.tasks.length === 0 && <p className="rounded-box border border-line bg-white p-8 text-center text-sm text-ink-muted">No {filter.type === "PICKUP" ? "pickup" : "delivery"} requests {filter.maxDistanceKm ? `within ${filter.maxDistanceKm} km` : "right now"}.</p>}
      {!!data?.tasks.length && (
        <>
          <ul className="grid gap-4 md:grid-cols-2">
            {data.tasks.map((task) => (
              <RequestCard key={task.id} task={task} isDisabled={!canTake || accept.isPending} isTaking={accept.isPending && accept.variables === task.id} onTake={takeOrder} />
            ))}
          </ul>
          <Pagination label="Request pages" page={data.meta.page} totalPage={data.meta.totalPage} summary={`${data.meta.totalDriverTasks} requests`} isFetching={isFetching} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
