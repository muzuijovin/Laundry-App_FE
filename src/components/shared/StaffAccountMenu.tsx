"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type RefObject } from "react";
import { MdHistory, MdLogout, MdPersonOutline } from "react-icons/md";
import { logout } from "@/api/auth/logout";
import { ROLES } from "@/constants/roles";
import { getErrorMessage, getInitials } from "@/features/attendance/utils/attendance.util";
import { useAuthStore } from "@/stores/auth.store";

// tutup menu saat klik di luar atau tekan Esc (efek DOM, bukan ambil data)
function useDismiss(ref: RefObject<HTMLDivElement | null>, isOpen: boolean, close: () => void) {
  useEffect(() => {
    if (!isOpen) return;
    const onPointer = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && close();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [ref, isOpen, close]);
}

// logout berhasil: pindah ke login staff, lalu bersihkan data login & cache supaya data akun lama tidak tersisa
function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const clearAuth = useAuthStore((state) => state.clearAuth);

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      router.replace("/login/staff");
      clearAuth();
      queryClient.clear();
    },
  });
}

function AccountHeader({ fullName, email, role }: { fullName: string; email: string; role: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-line px-4 py-3">
      <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-content">{getInitials(fullName)}</span>
      <div className="min-w-0">
        <p className="truncate font-semibold text-ink">{fullName}</p>
        <p className="truncate text-xs text-ink-muted">{email}</p>
        <span className="mt-1 inline-block rounded-full bg-secondary-100 px-2 py-0.5 text-xs font-semibold text-secondary-800">{role === ROLES.DRIVER ? "Driver" : "Worker"}</span>
      </div>
    </div>
  );
}

// tombol akun bulat di kanan header staff; klik untuk membuka info akun, riwayat absensi & logout
export default function StaffAccountMenu() {
  const { fullName, email, role } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = () => setIsOpen(false);
  const logoutMutation = useLogout();
  useDismiss(ref, isOpen, close);

  return (
    <div ref={ref} className="relative">
      <button type="button" aria-label="Account menu" aria-haspopup="menu" aria-expanded={isOpen} aria-controls="staff-account-menu" onClick={() => setIsOpen((open) => !open)} className="btn btn-circle btn-primary h-11 w-11 shadow-sm">
        <MdPersonOutline aria-hidden="true" className="h-6 w-6" />
      </button>
      {isOpen && (
        <div id="staff-account-menu" role="menu" className="absolute right-0 top-full z-30 mt-2 w-72 overflow-hidden rounded-box border border-line bg-white shadow-lg">
          <AccountHeader fullName={fullName} email={email} role={role} />
          <Link role="menuitem" href={`/${role.toLowerCase()}/attendance/history`} onClick={close} className="flex min-h-11 items-center gap-3 px-4 text-sm text-ink hover:bg-surface-muted">
            <MdHistory aria-hidden="true" className="h-5 w-5 text-ink-muted" /> Attendance History
          </Link>
          <button role="menuitem" type="button" disabled={logoutMutation.isPending} onClick={() => logoutMutation.mutate()} className="flex min-h-11 w-full items-center gap-3 border-t border-line px-4 text-sm font-semibold text-danger-text hover:bg-danger-soft disabled:opacity-60">
            {logoutMutation.isPending ? <span className="loading loading-spinner loading-sm" /> : <MdLogout aria-hidden="true" className="h-5 w-5" />} Log out
          </button>
          {logoutMutation.isError && <p role="alert" className="px-4 pb-3 text-xs text-danger-text">{getErrorMessage(logoutMutation.error)}</p>}
        </div>
      )}
    </div>
  );
}
