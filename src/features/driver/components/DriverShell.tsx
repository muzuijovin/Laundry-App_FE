"use client";

import { MdFingerprint, MdHistory, MdInventory2, MdOutlineTwoWheeler } from "react-icons/md";
import StaffShell, { type StaffNavItem } from "@/components/shared/StaffShell";
import { ROLES } from "@/constants/roles";

const NAV_ITEMS: StaffNavItem[] = [
  { href: "/driver/requests", label: "Requests", Icon: MdInventory2 },
  { href: "/driver/active-order", label: "Active Order", Icon: MdOutlineTwoWheeler },
  { href: "/driver/history", label: "History", Icon: MdHistory },
  { href: "/driver/attendance", label: "Attendance", Icon: MdFingerprint },
];

export default function DriverShell({ children }: { children: React.ReactNode }) {
  return (
    <StaffShell role={ROLES.DRIVER} navItems={NAV_ITEMS} notificationHref="/driver/notifications">
      {children}
    </StaffShell>
  );
}
