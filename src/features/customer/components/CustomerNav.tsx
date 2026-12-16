'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { House, MapPin, ReceiptText, Truck, User } from 'lucide-react';

export const NAV_ITEMS = [
  { href: '/', label: 'Beranda', Icon: House },
  { href: '/pickup', label: 'Pickup', Icon: Truck },
  { href: '/orders', label: 'Pesanan', Icon: ReceiptText },
  { href: '/addresses', label: 'Alamat', Icon: MapPin },
  { href: '/profile', label: 'Profil', Icon: User },
];

export function isNavActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href);
}

export default function CustomerNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label='Menu pelanggan'
      className='sticky bottom-0 z-20 mt-auto hidden border-t border-line bg-base-100 max-md:block'
    >
      <ul className='mx-auto grid w-full grid-cols-5'>
        {NAV_ITEMS.map(({ href, label, Icon }) => {
          const isActive = isNavActive(pathname, href);

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center gap-1 py-2.5 text-xs font-semibold ${
                  isActive ? 'text-primary' : 'text-ink-muted hover:text-ink'
                }`}
              >
                <Icon size={22} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}