'use client';
import { Store } from 'lucide-react';
import { LandingOutlet } from '@/api/landing/getLanding';
import { LocationStatus } from '@/stores/location.store';
import { capitalize } from '@/utils/capitalize';
import {
  estimatePickupMinutes,
  formatKm,
  isOutletOpen,
} from '../utils/landing.util';
import { useNow } from '@/features/attendance/hooks/useNow';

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
    <section className='space-y-3'>
      <div className='flex items-center justify-between'>
        <h2 className='font-heading text-lg font-bold'>Outlet Terdekat</h2>
        {outlet && now !== null && (
          <span
            className={`badge badge-sm font-semibold ${
              isOpen ? 'badge-success badge-soft' : 'badge-ghost'
            }`}
          >
            {isOpen ? 'Buka Sekarang' : 'Tutup'}
          </span>
        )}
      </div>

      <div className='rounded-2xl border border-line bg-base-100 p-4 shadow-sm'>
        {outlet ? (
          <>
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
            <p className='mt-3 text-sm text-ink-muted'>
              {outlet.addressLine}, {capitalize(outlet.district)},{' '}
              {capitalize(outlet.city)}
            </p>
          </>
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
