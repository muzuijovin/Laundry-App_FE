'use client';

import { Store } from 'lucide-react';
import { LandingOutlet } from '@/api/landing/getLanding';
import { LocationStatus } from '@/stores/location.store';
import { useNow } from '@/features/attendance/hooks/useNow';
import { capitalize } from '@/utils/capitalize';
import {
  estimatePickupMinutes,
  formatKm,
  isOutletOpen,
} from '../utils/landing.util';

type NearestOutletCardProps = {
  outlet: LandingOutlet | null;
  status: LocationStatus;
};

export default function NearestOutletCard({
  outlet,
  status,
}: NearestOutletCardProps) {
  const now = useNow();
  const isOpen = now !== null && isOutletOpen(new Date(now));
  const distanceKm = outlet?.distanceKm ?? 0;

  return (
    <section className='space-y-4 max-md:space-y-3'>
      <div className='flex items-center justify-between'>
        <h2 className='font-heading text-2xl font-bold max-md:text-lg'>
          Outlet Terdekat
        </h2>
        {outlet && now !== null && (
          <span
            className={`badge font-semibold max-md:badge-sm ${
              isOpen ? 'badge-success badge-soft' : 'badge-ghost'
            }`}
          >
            {isOpen ? 'Buka Sekarang' : 'Tutup'}
          </span>
        )}
      </div>

      <div className='rounded-2xl border border-line bg-base-100 p-6 shadow-sm max-md:p-4'>
        {outlet ? (
          <div className='flex items-center justify-between gap-6 max-md:flex-col max-md:items-start max-md:gap-3'>
            <div className='flex items-start gap-3'>
              <div className='rounded-lg bg-base-200 p-2 text-primary'>
                <Store size={20} />
              </div>
              <div>
                <p className='font-semibold'>{outlet.name}</p>
                <p className='text-sm text-ink-muted'>
                  Jarak {formatKm(distanceKm)} km · Estimasi jemput{' '}
                  {estimatePickupMinutes(distanceKm)} menit
                </p>
              </div>
            </div>
            <p className='max-w-sm text-right text-sm text-ink-muted max-md:max-w-none max-md:text-left'>
              {outlet.addressLine}, {capitalize(outlet.district)},{' '}
              {capitalize(outlet.city)}
            </p>
          </div>
        ) : (
          <p className='text-sm text-ink-muted'>
            {status === 'granted'
              ? 'Belum ada outlet yang menjangkau lokasi Anda.'
              : 'Izinkan akses lokasi untuk melihat outlet terdekat.'}
          </p>
        )}
      </div>
    </section>
  );
}