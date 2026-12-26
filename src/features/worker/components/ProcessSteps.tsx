"use client";

import { useState } from "react";
import { MdOutlineFactCheck } from "react-icons/md";
import ClockInNotice from "@/features/attendance/components/ClockInNotice";
import { useTodayAttendance } from "@/features/attendance/hooks/useTodayAttendance";
import { getAttendanceStatus } from "@/features/attendance/utils/attendance.util";
import { useBypassRequest } from "../hooks/useBypassRequest";
import { useCompleteProcess } from "../hooks/useProcessOrder";
import type { ItemCount, Station, StationProcess } from "../types/worker.types";
import { getMismatchedItemNames, isMismatchError } from "../utils/process.util";
import BypassRequestForm from "./BypassRequestForm";
import BypassStageTabs from "./BypassStageTabs";
import ItemRecountForm from "./ItemRecountForm";
import ProcessStatusTabs from "./ProcessStatusTabs";

const DONE_MESSAGE: Record<Station, string> = {
  WASHING: "Washing completed. The order has moved to the ironing station.",
  IRONING: "Ironing completed. The order has moved to the packing station.",
  PACKING: "Packing completed. The order has left your station.",
};

const BYPASS_MESSAGE = "Bypass requested. The order is on hold until the outlet admin decides. You can work on other orders in the meantime.";

// jumlah dari station sebelumnya sengaja disembunyikan, supaya worker benar-benar menghitung sendiri
export function BlindRecountNotice() {
  return (
    <div className="flex gap-3 rounded-box bg-accent-soft p-4">
      <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-content">
        <MdOutlineFactCheck className="h-5 w-5" />
      </span>
      <div className="text-sm">
        <p className="font-heading text-base font-bold text-ink">Blind Recount</p>
        <p className="text-ink-muted">Count every item in the basket yourself and enter the physical quantity. The recorded quantity is hidden on purpose. Enter 0 if an item is missing.</p>
      </div>
    </div>
  );
}

type ProcessStepsProps = { process: StationProcess; onFinished: (message: string) => void };

// langkah 1: hitung ulang item. langkah 2 (kalau jumlahnya memang beda): minta bypass
export default function ProcessSteps({ process, onFinished }: ProcessStepsProps) {
  const complete = useCompleteProcess(() => onFinished(DONE_MESSAGE[process.station]));
  const bypass = useBypassRequest(() => onFinished(BYPASS_MESSAGE));
  const [bypassCounts, setBypassCounts] = useState<ItemCount[] | null>(null);
  const { items } = process.order;
  const attendance = useTodayAttendance();
  const dutyStatus = attendance.isSuccess ? getAttendanceStatus(attendance.data) : null;
  const isMismatch = !!bypassCounts || isMismatchError(complete.error);

  const cancelBypass = () => {
    bypass.reset();
    setBypassCounts(null);
  };

  // BE menolak hasil hitung di luar jam tugas, jadi form nya tidak ditampilkan dari awal
  if (dutyStatus && dutyStatus !== "WORKING") return <ClockInNotice isDone={dutyStatus === "DONE"} attendanceHref="/worker/attendance" />;

  return (
    <>
      {bypassCounts ? <BypassStageTabs active="FORM" /> : <ProcessStatusTabs active={isMismatch ? "MISMATCH" : "COUNT"} />}
      {/* tetap terpasang saat disembunyikan, supaya isian tidak hilang kalau bypass dibatalkan */}
      <div className={bypassCounts ? "hidden" : "flex flex-col gap-4"}>
        <BlindRecountNotice />
        <ItemRecountForm items={items} isPending={complete.isPending} error={complete.error} onSubmit={(counts) => complete.mutate({ processId: process.id, items: counts })} onRequestBypass={setBypassCounts} />
      </div>
      {bypassCounts && <BypassRequestForm items={items} counts={bypassCounts} mismatchedNames={getMismatchedItemNames(complete.error)} isPending={bypass.isPending} error={bypass.error} onSubmit={(reason) => bypass.mutate({ processId: process.id, reason, items: bypassCounts })} onCancel={cancelBypass} />}
    </>
  );
}
