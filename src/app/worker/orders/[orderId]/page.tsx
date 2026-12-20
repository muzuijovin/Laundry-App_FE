"use client";

import Link from "next/link";
import { MdArrowBack } from "react-icons/md";
import ProcessOrderView from "@/features/worker/components/ProcessOrderView";
import { ROLES } from "@/constants/roles";
import withAuthGuard from "@/hoc/withAuthGuard";

function WorkerProcessOrderPage() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-6">
      <div className="mb-4 flex items-center gap-3">
        <Link href="/worker/orders" className="btn btn-circle btn-ghost h-11 w-11" aria-label="Back to orders">
          <MdArrowBack aria-hidden="true" className="h-5 w-5" />
        </Link>
        <h1 className="font-heading text-2xl font-bold text-ink">Process Order</h1>
      </div>
      <ProcessOrderView />
    </main>
  );
}

export default withAuthGuard(WorkerProcessOrderPage, [ROLES.WORKER]);
