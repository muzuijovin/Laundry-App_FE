'use client';

import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/config/site.config';
import { ROLES } from '@/constants/roles';
import { useAuthStore } from '@/stores/auth.store';
import NotificationBell from '@/features/notification/components/NotificationBell';
import { useUserLocation } from '@/features/landing/hooks/useUserLocation';
import { formatKm } from '@/features/landing/utils/landing.util';
import { useGetLanding } from '@/hooks/landing/useGetLanding';
import { usePathname } from 'next/navigation';
import { isNavActive, NAV_ITEMS } from './CustomerNav';

export default function CustomerHeader() {
  const pathname = usePathname();
  const role = useAuthStore((s) => s.role);
  const isChecked = useAuthStore((s) => s.isChecked);
  const isGuest = role === '';
  const isCustomer = role === ROLES.CUSTOMER;

  const { coords } = useUserLocation();
  const { data } = useGetLanding(coords);
  const nearest = data?.nearestOutlet;

  // sebelum login: tagline; sesudah login: outlet terdekat + jarak
  const showOutlet = isCustomer && nearest;
  const subtitle = showOutlet
    ? `${nearest.name} · ${formatKm(nearest.distanceKm ?? 0)} km`
    : siteConfig.tagline;

    return (
    <header className='sticky top-0 z-20 border-b border-line bg-base-100'>
      <div className='mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-8 max-lg:px-6 max-md:px-4'>
        <Link href='/' className='flex shrink-0 items-center gap-2'>
          <Image src='/brand-logo.svg' alt='' width={36} height={36} />
          <div className='leading-tight'>
            <p className='font-heading font-bold'>{siteConfig.name}</p>
            <p
              className={`text-xs ${showOutlet ? 'text-success' : 'text-ink-muted'}`}
            >
              {subtitle}
            </p>
          </div>
        </Link>

        {isChecked && isCustomer && (
          <nav
            aria-label='Menu pelanggan'
            className='flex items-center gap-1 max-md:hidden'
          >
            {NAV_ITEMS.map(({ href, label, Icon }) => {
              const isActive = isNavActive(pathname, href);

              return (
                <Link
                  key={href}
                  href={href}
                  aria-label={label}
                  aria-current={isActive ? 'page' : undefined}
                  className={`btn btn-ghost btn-sm gap-2 ${
                    isActive ? 'text-primary' : 'text-ink-muted'
                  }`}
                >
                  <Icon size={18} />
                  <span className='max-lg:hidden'>{label}</span>
                </Link>
              );
            })}
          </nav>
        )}

        {isChecked && isGuest && (
          <div className='flex gap-2'>
            <Link
              href='/login'
              className='btn btn-outline btn-primary max-md:btn-sm'
            >
              Masuk
            </Link>
            <Link href='/register' className='btn btn-primary max-md:btn-sm'>
              Daftar
            </Link>
          </div>
        )}
        {isChecked && isCustomer && <NotificationBell href='/notifications' />}
      </div>
    </header>
  );
}
