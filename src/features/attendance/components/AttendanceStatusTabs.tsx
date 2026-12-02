import type { AttendanceStatus } from "../types/attendance.types";

const STEPS: { status: AttendanceStatus; label: string }[] = [
  { status: "NOT_CLOCKED_IN", label: "Not Clocked In" },
  { status: "WORKING", label: "On Duty" },
  { status: "DONE", label: "Completed" },
];

// pil status ala Figma: status aktif di-highlight biru
export default function AttendanceStatusTabs({
  status,
}: {
  status: AttendanceStatus;
}) {
  return (
    <ul className="grid grid-cols-3 gap-2 rounded-full bg-surface-muted p-1 text-xs font-semibold">
      {STEPS.map((step) => {
        const isActive = step.status === status;
        const activeClass = isActive
          ? "bg-white text-accent-text shadow-sm"
          : "text-ink-muted";
        return (
          <li
            key={step.status}
            aria-current={isActive ? "step" : undefined}
            className={`flex items-center justify-center gap-1.5 rounded-full px-2 py-2 ${activeClass}`}
          >
            <span
              className={`h-2 w-2 rounded-full ${isActive ? "bg-primary" : "bg-line"}`}
            />
            {step.label}
          </li>
        );
      })}
    </ul>
  );
}
