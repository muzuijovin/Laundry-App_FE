"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { IconType } from "react-icons";
import { siteConfig } from "@/config/site.config";
import type { Role } from "@/constants/roles";
import NotificationBell from "@/features/notification/components/NotificationBell";
import { useAuthStore } from "@/stores/auth.store";
import StaffAccountMenu from "./StaffAccountMenu";

export type StaffNavItem = { href: string; label: string; Icon: IconType };

type StaffShellProps = {
  role: Role;
  navItems: StaffNavItem[];
  // lonceng hanya tampil kalau halaman notifikasinya sudah ada
  notificationHref?: string;
  children: React.ReactNode;
};

// logo sama dengan header homepage, tapi link nya ke halaman utama staff (menu pertama)
function StaffHeader({ homeHref, notificationHref }: { homeHref: string; notificationHref?: string }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <div className="mx-auto flex h-16 w-full max-w-4xl items-center justify-between px-4">
        <Link href={homeHref} className="flex shrink-0 items-center gap-2">
          <Image src="/brand-logo.svg" alt="" width={36} height={36} />
          <div className="leading-tight">
            <p className="font-heading font-bold text-ink">{siteConfig.name}</p>
            <p className="text-xs text-ink-muted">{siteConfig.tagline}</p>
          </div>
        </Link>
        <div className="flex items-center gap-3">
          {notificationHref && <NotificationBell href={notificationHref} />}
          <StaffAccountMenu />
        </div>
      </div>
    </header>
  );
}

function StaffNav({ navItems }: Pick<StaffShellProps, "navItems">) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main menu" className="sticky bottom-0 z-20 mt-auto border-t border-line bg-white">
      <ul className="mx-auto flex w-full max-w-4xl">
        {navItems.map(({ href, label, Icon }) => {
          const isActive = pathname.startsWith(href);
          return (
            <li key={href} className="flex-1">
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

// kerangka halaman driver & worker; header & menu hanya tampil kalau role yang login sesuai
export default function StaffShell({ role, navItems, notificationHref, children }: StaffShellProps) {
  const isAllowed = useAuthStore((state) => state.role) === role;

  return (
    <>
      {isAllowed && <StaffHeader homeHref={navItems[0].href} notificationHref={notificationHref} />}
      {children}
      {isAllowed && <StaffNav navItems={navItems} />}
    </>
  );
}
