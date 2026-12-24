"use client";

import JobHistoryView from "@/features/worker/components/JobHistoryView";
import { ROLES } from "@/constants/roles";
import withAuthGuard from "@/hoc/withAuthGuard";

function WorkerHistoryPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-6">
      <h1 className="mb-4 font-heading text-2xl font-bold text-ink">Job History</h1>
      <JobHistoryView />
    </main>
  );
}

export default withAuthGuard(WorkerHistoryPage, [ROLES.WORKER]);
