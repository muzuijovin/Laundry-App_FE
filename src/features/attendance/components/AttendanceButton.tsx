"use client";

import { MdCheckCircleOutline, MdLogout, MdTouchApp } from "react-icons/md";
import type { AttendanceStatus } from "../types/attendance.types";

type AttendanceButtonProps = {
  status: AttendanceStatus;
  isPending: boolean;
  onClockIn: () => void;
  onClockOut: () => void;
};

// warna, teks & halo tombol bulat per status (clock-in biru, clock-out merah, selesai abu tanpa halo)
const VARIANTS = {
  NOT_CLOCKED_IN: {
    label: "Clock In",
    hint: "Tap here",
    Icon: MdTouchApp,
    className:
      "bg-linear-to-b from-primary-500 to-primary-700 text-primary-content ring-primary-100",
    halo: "bg-primary-100/70",
  },
  WORKING: {
    label: "Clock Out",
    hint: "Tap to finish",
    Icon: MdLogout,
    className:
      "bg-linear-to-b from-error to-danger-text text-error-content ring-danger-soft",
    halo: "bg-danger-soft/70",
  },
  DONE: {
    label: "Done",
    hint: "See you tomorrow",
    Icon: MdCheckCircleOutline,
    className: "bg-surface-sunken text-ink-muted ring-surface-muted",
    halo: null,
  },
} as const;

export default function AttendanceButton({
  status,
  isPending,
  onClockIn,
  onClockOut,
}: AttendanceButtonProps) {
  const { label, hint, Icon, className, halo } = VARIANTS[status];

  return (
    <div className="relative mx-auto flex h-52 w-52 items-center justify-center">
      {/* lingkaran berdenyut di belakang tombol, mati kalau user memilih reduced motion */}
      {halo && <span aria-hidden="true" className={`absolute inset-0 rounded-full motion-safe:animate-pulse ${halo}`} />}
      <button
        type="button"
        onClick={status === "NOT_CLOCKED_IN" ? onClockIn : onClockOut}
        disabled={status === "DONE" || isPending}
        className={`relative flex h-44 w-44 flex-col items-center justify-center gap-1 rounded-full shadow-xl ring-8 transition hover:scale-105 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:hover:scale-100 ${className}`}
      >
        <span aria-hidden="true" className="mb-1 flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
          {isPending ? <span className="loading loading-spinner loading-md" /> : <Icon className="h-7 w-7" />}
        </span>
        <span className="font-heading text-xl font-bold">{label}</span>
        <span className="text-xs opacity-90">{hint}</span>
      </button>
    </div>
  );
}
