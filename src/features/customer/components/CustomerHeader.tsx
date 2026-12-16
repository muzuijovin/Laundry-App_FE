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

export default function CustomerHeader() {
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
      <div className='mx-auto flex h-16 w-full max-w-md items-center justify-between px-4'>
        <Link href='/' className='flex items-center gap-2'>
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

        {/* tunggu AuthSync selesai supaya tombol tidak berkedip */}
        {isChecked && isGuest && (
          <div className='flex gap-2'>
            <Link href='/login' className='btn btn-outline btn-primary btn-sm'>
              Masuk
            </Link>
            <Link href='/register' className='btn btn-primary btn-sm'>
              Daftar
            </Link>
          </div>
        )}
        {isChecked && isCustomer && <NotificationBell href='/notifications' />}
      </div>
    </header>
  );
}