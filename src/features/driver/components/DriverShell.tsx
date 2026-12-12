"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MdFingerprint, MdInventory2, MdOutlineTwoWheeler } from "react-icons/md";
import { siteConfig } from "@/config/site.config";
import { ROLES } from "@/constants/roles";
import NotificationBell from "@/features/notification/components/NotificationBell";
import { useAuthStore } from "@/stores/auth.store";

const NAV_ITEMS = [
  { href: "/driver/requests", label: "Requests", Icon: MdInventory2 },
  { href: "/driver/active-order", label: "Active Order", Icon: MdOutlineTwoWheeler },
  { href: "/driver/attendance", label: "Attendance", Icon: MdFingerprint },
];

function DriverHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <div className="mx-auto flex h-16 w-full max-w-4xl items-center justify-between px-4">
        <p className="font-heading text-lg font-bold text-ink">{siteConfig.name}</p>
        <NotificationBell href="/driver/notifications" />
      </div>
    </header>
  );
}

function DriverNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Driver menu" className="sticky bottom-0 z-20 mt-auto border-t border-line bg-white">
      <ul className="mx-auto grid w-full max-w-4xl grid-cols-3">
        {NAV_ITEMS.map(({ href, label, Icon }) => {
          const isActive = pathname.startsWith(href);
          return (
            <li key={href}>
              <Link href={href} aria-current={isActive ? "page" : undefined} className={`flex flex-col items-center gap-1 py-2.5 text-xs font-semibold ${isActive ? "text-primary" : "text-ink-muted hover:text-ink"}`}>
                <Icon aria-hidden="true" className="h-6 w-6" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

// kerangka halaman driver; header & menu hanya tampil kalau yang login memang driver
export default function DriverShell({ children }: { children: React.ReactNode }) {
  const isDriver = useAuthStore((state) => state.role) === ROLES.DRIVER;

  return (
    <>
      {isDriver && <DriverHeader />}
      {children}
      {isDriver && <DriverNav />}
    </>
  );
}
