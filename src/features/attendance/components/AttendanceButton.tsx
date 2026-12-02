"use client";

import { MdCheckCircleOutline, MdLogout, MdTouchApp } from "react-icons/md";
import type { AttendanceStatus } from "../types/attendance.types";

type AttendanceButtonProps = {
  status: AttendanceStatus;
  isPending: boolean;
  onClockIn: () => void;
  onClockOut: () => void;
};

// warna & teks tombol bulat per status (clock-in biru, clock-out merah, selesai abu)
const VARIANTS = {
  NOT_CLOCKED_IN: {
    label: "Clock In",
    hint: "Tap here",
    Icon: MdTouchApp,
    className:
      "bg-linear-to-b from-primary-500 to-primary-700 text-primary-content ring-primary-100",
  },
  WORKING: {
    label: "Clock Out",
    hint: "Tap to finish",
    Icon: MdLogout,
    className:
      "bg-linear-to-b from-error to-danger-text text-error-content ring-danger-soft",
  },
  DONE: {
    label: "Done",
    hint: "See you tomorrow",
    Icon: MdCheckCircleOutline,
    className: "bg-surface-sunken text-ink-muted ring-surface-muted",
  },
} as const;

export default function AttendanceButton({
  status,
  isPending,
  onClockIn,
  onClockOut,
}: AttendanceButtonProps) {
  const { label, hint, Icon, className } = VARIANTS[status];

  return (
    <button
      type="button"
      onClick={status === "NOT_CLOCKED_IN" ? onClockIn : onClockOut}
      disabled={status === "DONE" || isPending}
      className={`mx-auto flex h-44 w-44 flex-col items-center justify-center gap-1 rounded-full shadow-lg ring-8 transition hover:scale-105 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:hover:scale-100 ${className}`}
    >
      {isPending ? (
        <span className="loading loading-spinner loading-md" />
      ) : (
        <Icon aria-hidden="true" className="h-9 w-9" />
      )}
      <span className="font-heading text-xl font-bold">{label}</span>
      <span className="text-xs opacity-90">{hint}</span>
    </button>
  );
}
