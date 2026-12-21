"use client";

import { MdFingerprint, MdLocalLaundryService } from "react-icons/md";
import StaffShell, { type StaffNavItem } from "@/components/shared/StaffShell";
import { ROLES } from "@/constants/roles";

const NAV_ITEMS: StaffNavItem[] = [
  { href: "/worker/orders", label: "Orders", Icon: MdLocalLaundryService },
  { href: "/worker/attendance", label: "Attendance", Icon: MdFingerprint },
];

export default function WorkerShell({ children }: { children: React.ReactNode }) {
  return (
    <StaffShell role={ROLES.WORKER} navItems={NAV_ITEMS} notificationHref="/worker/notifications">
      {children}
    </StaffShell>
  );
}
