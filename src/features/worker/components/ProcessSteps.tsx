"use client";

import { useState } from "react";
import Notice from "@/components/shared/Notice";
import ClockInNotice from "@/features/attendance/components/ClockInNotice";
import { useTodayAttendance } from "@/features/attendance/hooks/useTodayAttendance";
import { getAttendanceStatus } from "@/features/attendance/utils/attendance.util";
import { useBypassRequest } from "../hooks/useBypassRequest";
import { useCompleteProcess } from "../hooks/useProcessOrder";
import type { ItemCount, Station, StationProcess } from "../types/worker.types";
import BypassRequestForm from "./BypassRequestForm";
import ItemRecountForm from "./ItemRecountForm";

const DONE_MESSAGE: Record<Station, string> = {
  WASHING: "Washing completed. The order has moved to the ironing station.",
  IRONING: "Ironing completed. The order has moved to the packing station.",
  PACKING: "Packing completed. The order has left your station.",
};

const BYPASS_MESSAGE = "Bypass requested. The order is on hold until the outlet admin decides. You can work on other orders in the meantime.";

type ProcessStepsProps = { process: StationProcess; onFinished: (message: string) => void };

// langkah 1: hitung ulang item. langkah 2 (kalau jumlahnya memang beda): minta bypass
export default function ProcessSteps({ process, onFinished }: ProcessStepsProps) {
  const complete = useCompleteProcess(() => onFinished(DONE_MESSAGE[process.station]));
  const bypass = useBypassRequest(() => onFinished(BYPASS_MESSAGE));
  const [bypassCounts, setBypassCounts] = useState<ItemCount[] | null>(null);
  const { items } = process.order;
  const attendance = useTodayAttendance();
  const dutyStatus = attendance.isSuccess ? getAttendanceStatus(attendance.data) : null;

  const cancelBypass = () => {
    bypass.reset();
    setBypassCounts(null);
  };

  // BE menolak hasil hitung di luar jam tugas, jadi form nya tidak ditampilkan dari awal
  if (dutyStatus && dutyStatus !== "WORKING") return <ClockInNotice isDone={dutyStatus === "DONE"} attendanceHref="/worker/attendance" />;

  return (
    <>
      {/* tetap terpasang saat disembunyikan, supaya isian tidak hilang kalau bypass dibatalkan */}
      <div className={bypassCounts ? "hidden" : "flex flex-col gap-4"}>
        <Notice tone="info">
          <p className="font-semibold">Count every item yourself</p>
          <p>The recorded quantity is hidden on purpose. Enter what you actually have, and 0 if an item is missing.</p>
        </Notice>
        <ItemRecountForm items={items} isPending={complete.isPending} error={complete.error} onSubmit={(counts) => complete.mutate({ processId: process.id, items: counts })} onRequestBypass={setBypassCounts} />
      </div>
      {bypassCounts && <BypassRequestForm items={items} counts={bypassCounts} isPending={bypass.isPending} error={bypass.error} onSubmit={(reason) => bypass.mutate({ processId: process.id, reason, items: bypassCounts })} onCancel={cancelBypass} />}
    </>
  );
}
