"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import Notice from "@/components/shared/Notice";
import { getErrorMessage } from "@/features/attendance/utils/attendance.util";
import { useProcessDetail } from "../hooks/useProcessOrder";
import BypassStageTabs from "./BypassStageTabs";
import ProcessOrderSummary from "./ProcessOrderSummary";
import ProcessStatusTabs from "./ProcessStatusTabs";
import ProcessSteps from "./ProcessSteps";
import StartOrderPanel from "./StartOrderPanel";

const UNAVAILABLE_MESSAGE = "This order is not available. It may be finished or already taken by another worker.";

const ON_HOLD_MESSAGE = "This order is on hold until the outlet admin decides on the bypass request.";

// hasil akhir (selesai / bypass terkirim), atau alasan kenapa order nya tidak bisa dikerjakan
function ResultPanel({ tone, message }: { tone: "success" | "info"; message: string }) {
  return (
    <div className="flex flex-col gap-4">
      {tone === "success" && <ProcessStatusTabs active="DONE" />}
      <Notice tone={tone}>{message}</Notice>
      <Link href="/worker/orders" className="btn btn-primary btn-lg">Back to orders</Link>
    </div>
  );
}

// proses satu order di station: hitung ulang item, lalu pindah station atau minta bypass (SCRUM-49, SCRUM-50)
export default function ProcessOrderView() {
  const { orderId } = useParams<{ orderId: string }>();
  const { data: process, isFetching, error } = useProcessDetail(orderId);
  const [result, setResult] = useState<string | null>(null);

  // IN_PROGRESS dicek duluan: kalau bypass ditolak admin, order nya bisa dikerjakan lagi walau `result` masih tersimpan
  if (result && process?.status !== "IN_PROGRESS") return <ResultPanel tone="success" message={result} />;
  if (process) {
    return (
      <div className="flex flex-col gap-4">
        <ProcessOrderSummary process={process} />
        {process.status === "IN_PROGRESS" && <ProcessSteps process={process} onFinished={setResult} />}
        {process.status === "WAITING" && <StartOrderPanel process={process} />}
        {process.status === "BYPASS_REQUESTED" && (
          <>
            <BypassStageTabs active="WAITING" />
            <ResultPanel tone="info" message={ON_HOLD_MESSAGE} />
          </>
        )}
      </div>
    );
  }
  if (isFetching) return <span role="status" aria-label="Loading order" className="loading loading-spinner loading-md mx-auto block text-primary" />;
  if (error) return <Notice tone="error">{getErrorMessage(error)}</Notice>;
  return <ResultPanel tone="info" message={UNAVAILABLE_MESSAGE} />;
}
