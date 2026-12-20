import Notice from "@/components/shared/Notice";
import ClockInNotice from "@/features/attendance/components/ClockInNotice";
import { getErrorMessage } from "@/features/attendance/utils/attendance.util";
import { useTakeOrder } from "../hooks/useTakeOrder";
import type { StationProcess } from "../types/worker.types";

// order masih menunggu: tampilkan jenis item (tanpa jumlah) + tombol ambil
export default function StartOrderPanel({ process }: { process: StationProcess }) {
  const { takeOrder, status, error, isDisabled, startingId } = useTakeOrder();

  return (
    <>
      {status && status !== "WORKING" && <ClockInNotice isDone={status === "DONE"} attendanceHref="/worker/attendance" />}
      <section aria-label="Items" className="rounded-box border border-line bg-white p-4 shadow-sm">
        <h2 className="font-semibold text-ink">Items</h2>
        <ul className="mt-2 flex list-disc flex-col gap-1 pl-5 text-sm text-ink-muted">
          {process.order.items.map(({ laundryItem }) => <li key={laundryItem.id} className="wrap-break-word">{laundryItem.name}</li>)}
        </ul>
      </section>
      {error && <Notice tone="error">{getErrorMessage(error)}</Notice>}
      <button type="button" className="btn btn-primary btn-lg" disabled={isDisabled} onClick={() => takeOrder(process)}>
        {startingId && <span className="loading loading-spinner loading-sm" />}
        Process Order
      </button>
    </>
  );
}
