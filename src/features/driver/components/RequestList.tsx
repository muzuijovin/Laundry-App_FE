"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDebounce } from "use-debounce";
import Notice from "@/components/shared/Notice";
import Pagination from "@/components/shared/Pagination";
import { useTodayAttendance } from "@/features/attendance/hooks/useTodayAttendance";
import { getAttendanceStatus, getErrorMessage } from "@/features/attendance/utils/attendance.util";
import { useActiveOrder } from "../hooks/useActiveOrder";
import { useDriverRequests } from "../hooks/useDriverRequests";
import { useAcceptPickup } from "../hooks/usePickupActions";
import ActiveOrderBanner from "./ActiveOrderBanner";
import RequestCard from "./RequestCard";
import RequestFilter, { type RequestFilterValues } from "./RequestFilter";

const PAGE_SIZE = 10;
const INITIAL_FILTER: RequestFilterValues = { search: "", sortBy: "createdAt", order: "asc" };

// BE menolak ambil order kalau belum clock-in / sudah clock-out, jadi kasih tahu dari awal
function AttendanceNotice({ isDone }: { isDone: boolean }) {
  if (isDone) return <Notice tone="info">You have clocked out today, so you can&apos;t take more orders.</Notice>;
  return (
    <Notice tone="info">
      You must clock in before taking an order. <Link href="/driver/attendance" className="font-semibold underline">Go to attendance</Link>
    </Notice>
  );
}

// syarat boleh ambil order: kedua data sudah terbaca, sedang bertugas & tidak punya order aktif
function useTakeEligibility() {
  const active = useActiveOrder();
  const attendance = useTodayAttendance();
  const status = attendance.isSuccess ? getAttendanceStatus(attendance.data) : null;
  const canTake = status === "WORKING" && active.isSuccess && !active.data;

  return { activeTask: active.data, status, canTake, error: active.error ?? attendance.error };
}

// daftar request pickup/delivery di outlet driver (SCRUM-40)
export default function RequestList() {
  const router = useRouter();
  const [filter, setFilter] = useState(INITIAL_FILTER);
  const [page, setPage] = useState(1);
  const [search] = useDebounce(filter.search, 400);
  const { data, isPending, error, isFetching } = useDriverRequests({ ...filter, search, page, limit: PAGE_SIZE });
  const { activeTask, status, canTake, error: eligibilityError } = useTakeEligibility();
  const accept = useAcceptPickup();
  const shownError = accept.error ?? error ?? eligibilityError;

  const changeFilter = (patch: Partial<RequestFilterValues>) => {
    setFilter((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };
  const takeOrder = (taskId: string) => accept.mutate(taskId, { onSuccess: () => router.push("/driver/active-order") });

  return (
    <div className="flex flex-col gap-4">
      {activeTask && <ActiveOrderBanner orderNumber={activeTask.order.orderNumber} />}
      {!activeTask && status && status !== "WORKING" && <AttendanceNotice isDone={status === "DONE"} />}
      <RequestFilter value={filter} onChange={changeFilter} />
      {shownError && <Notice tone="error">{getErrorMessage(shownError)}</Notice>}
      {isPending && <span className="loading loading-spinner loading-md mx-auto text-primary" />}
      {data?.tasks.length === 0 && <p className="rounded-box border border-line bg-white p-8 text-center text-sm text-ink-muted">No requests found.</p>}
      {data && (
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
