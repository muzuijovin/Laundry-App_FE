"use client";

import RequestList from "@/features/driver/components/RequestList";
import { ROLES } from "@/constants/roles";
import withAuthGuard from "@/hoc/withAuthGuard";

function DriverRequestsPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-6">
      <h1 className="mb-4 font-heading text-2xl font-bold text-ink">Pickup &amp; Delivery Requests</h1>
      <RequestList />
    </main>
  );
}

export default withAuthGuard(DriverRequestsPage, [ROLES.DRIVER]);
