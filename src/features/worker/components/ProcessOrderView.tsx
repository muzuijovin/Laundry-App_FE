"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import Notice from "@/components/shared/Notice";
import { formatShortDate, formatTime, getErrorMessage, toTitleCase } from "@/features/attendance/utils/attendance.util";
import { useProcessDetail } from "../hooks/useProcessOrder";
import type { StationProcess } from "../types/worker.types";
import ProcessSteps from "./ProcessSteps";
import StartOrderPanel from "./StartOrderPanel";

const UNAVAILABLE_MESSAGE = "This order is not available. It may be finished or already taken by another worker.";

const ON_HOLD_MESSAGE = "This order is on hold until the outlet admin decides on the bypass request.";

// hasil akhir (selesai / bypass terkirim), atau alasan kenapa order nya tidak bisa dikerjakan
function ResultPanel({ tone, message }: { tone: "success" | "info"; message: string }) {
  return (
    <div className="flex flex-col gap-4">
      <Notice tone={tone}>{message}</Notice>
      <Link href="/worker/orders" className="btn btn-primary btn-lg">Back to orders</Link>
    </div>
  );
}

function OrderSummary({ process }: { process: StationProcess }) {
  const { orderNumber, customer, totalWeightKg } = process.order;
  return (
    <section aria-label="Order summary" className="rounded-box border border-line bg-white p-4 shadow-sm">
      <p className="text-xs text-ink-muted">{toTitleCase(process.station)} station</p>
      <p className="break-all font-heading text-xl font-bold text-ink">{orderNumber}</p>
      <p className="mt-1 wrap-break-word font-semibold text-ink">{customer.fullName}</p>
      <p className="text-sm text-ink-muted">
        {totalWeightKg && `${Number(totalWeightKg)} kg · `}Received {formatShortDate(process.createdAt)}, {formatTime(process.createdAt)} WIB
      </p>
    </section>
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
        <OrderSummary process={process} />
        {process.status === "IN_PROGRESS" && <ProcessSteps process={process} onFinished={setResult} />}
        {process.status === "WAITING" && <StartOrderPanel process={process} />}
        {process.status === "BYPASS_REQUESTED" && <ResultPanel tone="info" message={ON_HOLD_MESSAGE} />}
      </div>
    );
  }
  if (isFetching) return <span role="status" aria-label="Loading order" className="loading loading-spinner loading-md mx-auto block text-primary" />;
  if (error) return <Notice tone="error">{getErrorMessage(error)}</Notice>;
  return <ResultPanel tone="info" message={UNAVAILABLE_MESSAGE} />;
}
