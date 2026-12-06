"use client";

import AttendanceReportView from "@/features/attendance/components/AttendanceReportView";
import { ROLES } from "@/constants/roles";
import withAuthGuard from "@/hoc/withAuthGuard";

function AdminAttendancePage() {
  return (
    <main className="flex min-w-0 flex-col gap-6 bg-page p-4 sm:p-6">
      <header>
        <h1 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
          Attendance Report
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Monitor clock-in, clock-out and working hours of drivers and workers.
        </p>
      </header>
      <AttendanceReportView />
    </main>
  );
}

export default withAuthGuard(AdminAttendancePage, [ROLES.OUTLET_ADMIN, ROLES.SUPER_ADMIN]);
