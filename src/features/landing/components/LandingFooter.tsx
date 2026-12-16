'use client';
import Link from 'next/link';
import { siteConfig } from '@/config/site.config';
import { formatHour } from '../utils/landing.util';
import { useNow } from '@/features/attendance/hooks/useNow';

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
      <div className='mx-auto w-full max-w-md px-4 py-6'>
        <div className='flex items-center justify-between'>
          <p className='font-heading font-bold'>{siteConfig.name} Laundry</p>
          <p className='text-sm text-ink-muted'>
            Buka {formatHour(siteConfig.openHour)} –{' '}
            {formatHour(siteConfig.closeHour)} WIB
          </p>
        </div>
        <nav className='mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-muted'>
          {FOOTER_LINKS.map(({ href, label }) => (
            <Link key={href} href={href} className='hover:text-primary'>
              {label}
            </Link>
          ))}
        </nav>
        <p className='mt-3 text-xs text-ink-muted'>
          © {year} {siteConfig.name} App. Layanan antar-jemput multi-cabang.
        </p>
      </div>
    </footer>
  );
}
