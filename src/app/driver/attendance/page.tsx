"use client";

import AttendanceView from "@/features/attendance/components/AttendanceView";
import { ROLES } from "@/constants/roles";
import withAuthGuard from "@/hoc/withAuthGuard";

function DriverAttendancePage() {
  return (
    <main className="min-h-screen bg-page px-4 py-6">
      {/* judul tampil di header staff (menyusul), tetap ada untuk screen reader */}
      <h1 className="sr-only">Attendance</h1>
      <AttendanceView historyHref="/driver/attendance/history" />
    </main>
  );
}

export default withAuthGuard(DriverAttendancePage, [ROLES.DRIVER]);
