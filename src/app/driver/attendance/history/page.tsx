"use client";

import Link from "next/link";
import { MdArrowBack } from "react-icons/md";
import AttendanceLogView from "@/features/attendance/components/AttendanceLogView";
import { ROLES } from "@/constants/roles";
import withAuthGuard from "@/hoc/withAuthGuard";

function DriverAttendanceHistoryPage() {
  return (
    <main className="min-h-screen bg-page px-4 py-6 sm:py-10">
      <div className="mx-auto mb-6 flex w-full max-w-4xl items-center gap-3">
        <Link
          href="/driver/attendance"
          className="btn btn-ghost btn-sm btn-circle"
          aria-label="Back to attendance"
        >
          <MdArrowBack aria-hidden="true" className="h-5 w-5" />
        </Link>
        <h1 className="font-heading text-2xl font-bold text-ink">
          Attendance History
        </h1>
      </div>
      <AttendanceLogView />
    </main>
  );
}

export default withAuthGuard(DriverAttendanceHistoryPage, [ROLES.DRIVER]);
