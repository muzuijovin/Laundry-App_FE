"use client";

import { MdFingerprint, MdHistory, MdLocalLaundryService } from "react-icons/md";
import StaffShell, { type StaffNavItem } from "@/components/shared/StaffShell";
import { ROLES } from "@/constants/roles";

const NAV_ITEMS: StaffNavItem[] = [
  { href: "/worker/orders", label: "Orders", Icon: MdLocalLaundryService },
  { href: "/worker/history", label: "History", Icon: MdHistory },
  { href: "/worker/attendance", label: "Attendance", Icon: MdFingerprint },
];

export default function WorkerShell({ children }: { children: React.ReactNode }) {
  return (
    <StaffShell role={ROLES.WORKER} navItems={NAV_ITEMS} notificationHref="/worker/notifications">
      {children}
    </StaffShell>
  );
}
