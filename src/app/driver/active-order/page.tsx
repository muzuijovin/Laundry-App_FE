"use client";

import ActiveOrderView from "@/features/driver/components/ActiveOrderView";
import { ROLES } from "@/constants/roles";
import withAuthGuard from "@/hoc/withAuthGuard";

function DriverActiveOrderPage() {
  return (
    <main className="mx-auto w-full max-w-xl px-4 py-6">
      <h1 className="mb-4 font-heading text-2xl font-bold text-ink">Active Order</h1>
      <ActiveOrderView />
    </main>
  );
}

export default withAuthGuard(DriverActiveOrderPage, [ROLES.DRIVER]);
