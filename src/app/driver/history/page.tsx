"use client";

import DriverHistoryView from "@/features/driver/components/DriverHistoryView";
import { ROLES } from "@/constants/roles";
import withAuthGuard from "@/hoc/withAuthGuard";

function DriverHistoryPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-6">
      <h1 className="mb-4 font-heading text-2xl font-bold text-ink">Task History</h1>
      <DriverHistoryView />
    </main>
  );
}

export default withAuthGuard(DriverHistoryPage, [ROLES.DRIVER]);
