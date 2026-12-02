"use client";

import AttendanceView from "@/features/attendance/components/AttendanceView";
import { ROLES } from "@/constants/roles";
import withAuthGuard from "@/hoc/withAuthGuard";

function DriverAttendancePage() {
  return (
    <main className="min-h-screen bg-page px-4 py-10">
      <h1 className="mb-6 text-center font-heading text-2xl font-bold text-ink">
        Attendance
      </h1>
      <AttendanceView />
    </main>
  );
}

export default withAuthGuard(DriverAttendancePage, [ROLES.DRIVER]);
