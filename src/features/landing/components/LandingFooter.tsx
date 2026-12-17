'use client';

import Link from 'next/link';
import { siteConfig } from '@/config/site.config';
import { useNow } from '@/features/attendance/hooks/useNow';
import { formatHour } from '../utils/landing.util';

const FOOTER_LINKS = [
  { href: '/pickup', label: 'Pesan Pickup' },
  { href: '/orders', label: 'Lacak Pesanan' },
  { href: '/login', label: 'Masuk' },
  { href: '/register', label: 'Daftar' },
];

export default function LandingFooter() {
  const now = useNow();
  const year = now !== null ? new Date(now).getFullYear() : null;

  return (
    <footer className='border-t border-line bg-base-100'>
      <div className='mx-auto w-full max-w-6xl space-y-6 px-8 py-10 max-lg:px-6 max-md:space-y-3 max-md:px-4 max-md:py-6'>
        <div className='flex items-center justify-between gap-8 max-md:flex-col max-md:items-start max-md:gap-3'>
          <p className='font-heading text-lg font-bold max-md:text-base'>
            {siteConfig.name} Laundry
          </p>
          <nav className='flex flex-wrap gap-x-6 gap-y-1 text-sm text-ink-muted max-md:order-last max-md:gap-x-4'>
            {FOOTER_LINKS.map(({ href, label }) => (
              <Link key={href} href={href} className='hover:text-primary'>
                {label}
              </Link>
            ))}
          </nav>
          <p className='text-sm text-ink-muted'>
            Buka {formatHour(siteConfig.openHour)} –{' '}
            {formatHour(siteConfig.closeHour)} WIB
          </p>
        </div>
        {year !== null && (
          <p className='text-xs text-ink-muted'>
            © {year} {siteConfig.name} App. Layanan antar-jemput multi-cabang.
          </p>
        )}
      </div>
    </footer>
  );
}