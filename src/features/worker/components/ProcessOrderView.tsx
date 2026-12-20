"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import Notice from "@/components/shared/Notice";
import { formatShortDate, formatTime, getErrorMessage, toTitleCase } from "@/features/attendance/utils/attendance.util";
import { useProcessDetail } from "../hooks/useProcessOrder";
import type { StationProcess } from "../types/worker.types";
import ProcessSteps from "./ProcessSteps";

const UNAVAILABLE_MESSAGE = "You can't process this order right now. It may be finished, waiting for a bypass decision, or not assigned to you.";

// tampil setelah selesai / minta bypass, atau kalau order nya tidak sedang dikerjakan worker ini
function ResultPanel({ message }: { message: string | null }) {
  return (
    <div className="flex flex-col gap-4">
      <Notice tone={message ? "success" : "info"}>{message ?? UNAVAILABLE_MESSAGE}</Notice>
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
      <p className="mt-1 break-words font-semibold text-ink">{customer.fullName}</p>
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

  // process dicek duluan: kalau bypass ditolak admin, order nya bisa dikerjakan lagi walau `result` masih tersimpan
  if (process) {
    return (
      <div className="flex flex-col gap-4">
        <OrderSummary process={process} />
        <ProcessSteps key={process.id} process={process} onFinished={setResult} />
      </div>
    );
  }
  if (result) return <ResultPanel message={result} />;
  if (isFetching) return <span role="status" aria-label="Loading order" className="loading loading-spinner loading-md mx-auto block text-primary" />;
  if (error) return <Notice tone="error">{getErrorMessage(error)}</Notice>;
  return <ResultPanel message={null} />;
}
