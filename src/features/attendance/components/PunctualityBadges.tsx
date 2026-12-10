import type { Attendance } from "../types/attendance.types";
import { formatMinutes } from "../utils/attendance.util";

const badgeClass = "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold";

function Badge({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <span className={`${badgeClass} ${className}`}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

type PunctualityBadgesProps = {
  attendance: Pick<Attendance, "lateMinutes" | "earlyCheckoutMinutes" | "workStartAt">;
};

// status ketepatan waktu dari BE: telat saat clock-in & / atau pulang sebelum jam wajib selesai
export default function PunctualityBadges({ attendance }: PunctualityBadgesProps) {
  const { lateMinutes, earlyCheckoutMinutes, workStartAt } = attendance;
  // absensi lama (sebelum ada shift) tidak punya data ketepatan waktu
  if (!workStartAt) return <span className="text-xs text-ink-muted">-</span>;

  return (
    <span className="inline-flex flex-wrap gap-1.5">
      {lateMinutes > 0 ? (
        <Badge className="bg-danger-soft text-danger-text">Late {formatMinutes(lateMinutes)}</Badge>
      ) : (
        <Badge className="bg-success-soft text-success-text">On time</Badge>
      )}
      {earlyCheckoutMinutes > 0 && (
        <Badge className="bg-warning-soft text-warning-text">Early out {formatMinutes(earlyCheckoutMinutes)}</Badge>
      )}
    </span>
  );
}
