"use client";

import { MdOutlineCalendarToday, MdOutlineStorefront } from "react-icons/md";
import { ROLES } from "@/constants/roles";
import { useAuthStore } from "@/stores/auth.store";
import { useNow } from "../hooks/useNow";
import type { AttendanceStatus, AttendanceSummaryData } from "../types/attendance.types";
import { formatLongDate, getInitials, toTitleCase } from "../utils/attendance.util";

type WorkerIdentityCardProps = { summary?: AttendanceSummaryData; status: AttendanceStatus };

// "Washing Worker" untuk worker, "Driver" untuk driver
function getRoleLabel(role: string, station?: AttendanceSummaryData["station"]) {
  if (role === ROLES.DRIVER) return "Driver";
  return station ? `${toTitleCase(station)} Worker` : "Worker";
}

// inisial nama (belum ada foto profil), titik hijau selama sedang bekerja
function Avatar({ fullName, isWorking }: { fullName: string; isWorking: boolean }) {
  const label = isWorking ? "On duty" : "Off duty";
  return (
    <div className="relative shrink-0">
      <span aria-hidden="true" className="flex h-14 w-14 items-center justify-center rounded-full bg-primary font-heading text-lg font-bold text-primary-content shadow-md">
        {getInitials(fullName)}
      </span>
      <span aria-hidden="true" className={`absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-2 border-white ${isWorking ? "bg-success-text" : "bg-neutral-300"}`} />
      <span className="sr-only">{label}</span>
    </div>
  );
}

// sapaan, peran, outlet & tanggal hari ini
export default function WorkerIdentityCard({ summary, status }: WorkerIdentityCardProps) {
  const { fullName, role } = useAuthStore();
  const now = useNow();

  return (
    <section aria-label="Your profile" className="flex items-center justify-between gap-4 rounded-box border border-line bg-linear-to-r from-white via-white to-secondary-50 p-4 shadow-sm">
      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-heading text-xl font-bold text-ink">Hi, {fullName.split(" ")[0] || "there"} <span aria-hidden="true">👋</span></p>
          <span className="rounded-full bg-secondary-100 px-2.5 py-0.5 text-xs font-semibold text-secondary-800">{getRoleLabel(role, summary?.station)}</span>
        </div>
        <p className="flex items-center gap-1.5 text-sm text-ink">
          <MdOutlineStorefront aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
          <span className="truncate">{summary?.outlet?.name ?? "Outlet not assigned"}</span>
        </p>
        <p className="flex items-center gap-1.5 text-xs text-ink-muted">
          <MdOutlineCalendarToday aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          {now ? formatLongDate(now) : " "}
        </p>
      </div>
      <Avatar fullName={fullName} isWorking={status === "WORKING"} />
    </section>
  );
}
