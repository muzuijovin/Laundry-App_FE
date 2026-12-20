"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import Notice from "@/components/shared/Notice";
import { formatShortDate, formatTime, getErrorMessage, toTitleCase } from "@/features/attendance/utils/attendance.util";
import { useCompleteProcess, useProcessDetail } from "../hooks/useProcessOrder";
import type { ItemCount, Station, StationProcess } from "../types/worker.types";
import ItemRecountForm from "./ItemRecountForm";

const DONE_MESSAGE: Record<Station, string> = {
  WASHING: "Washing completed. The order has moved to the ironing station.",
  IRONING: "Ironing completed. The order has moved to the packing station.",
  PACKING: "Packing completed. The order has left your station.",
};

// tampil setelah selesai, atau kalau order nya bukan / tidak lagi dikerjakan worker ini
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
      <p className="mt-1 break-words font-semibold text-ink">{customer.fullName}</p>
      <p className="text-sm text-ink-muted">
        {totalWeightKg && `${Number(totalWeightKg)} kg · `}Received {formatShortDate(process.createdAt)}, {formatTime(process.createdAt)} WIB
      </p>
    </section>
  );
}

// proses satu order di station: hitung ulang item, lalu pindah ke station berikutnya (SCRUM-49)
export default function ProcessOrderView() {
  const { orderId } = useParams<{ orderId: string }>();
  const { data: process, isPending, error } = useProcessDetail(orderId);
  const complete = useCompleteProcess();
  // disimpan sendiri karena order yang selesai hilang dari daftar IN_PROGRESS
  const [finishedStation, setFinishedStation] = useState<Station | null>(null);

  if (finishedStation) return <ResultPanel tone="success" message={DONE_MESSAGE[finishedStation]} />;
  if (isPending) return <span role="status" aria-label="Loading order" className="loading loading-spinner loading-md mx-auto block text-primary" />;
  if (error && !process) return <Notice tone="error">{getErrorMessage(error)}</Notice>;
  if (!process) return <ResultPanel tone="info" message="This order is not in progress or not assigned to you." />;

  const finish = (items: ItemCount[]) =>
    complete.mutate({ processId: process.id, items }, { onSuccess: () => setFinishedStation(process.station) });

  return (
    <div className="flex flex-col gap-4">
      <OrderSummary process={process} />
      <Notice tone="info">
        <p className="font-semibold">Count every item yourself</p>
        <p>The recorded quantity is hidden on purpose. Enter what you actually have, and 0 if an item is missing.</p>
      </Notice>
      <ItemRecountForm key={process.id} items={process.order.items} isPending={complete.isPending} error={complete.error} onSubmit={finish} />
    </div>
  );
}
