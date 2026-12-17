'use client';

import { MapPin } from 'lucide-react';
import { useUserLocation } from '../hooks/useUserLocation';

export default function LocationBanner() {
  const { status, isBannerDismissed, requestLocation, dismissBanner } =
    useUserLocation();

  if (isBannerDismissed || status === 'granted' || status === 'unsupported')
    return null;

  return (
    <section className='flex items-center justify-between gap-6 rounded-2xl border border-line bg-base-100 p-5 shadow-sm max-md:flex-col max-md:items-start max-md:gap-3 max-md:p-4'>
      <div>
        <div className='flex items-center gap-2'>
          <MapPin size={18} className='text-success' />
          <p className='font-semibold'>Aktifkan Lokasi Anda</p>
        </div>
        <p className='mt-1 text-sm text-ink-muted'>
          {status === 'denied'
            ? 'Izin lokasi ditolak. Aktifkan lokasi dari pengaturan browser Anda.'
            : 'Izinkan akses koordinat agar kami dapat mencocokkan outlet laundry terdekat secara otomatis.'}
        </p>
      </div>
      <div className='flex shrink-0 items-center gap-2'>
        <button
          type='button'
          onClick={requestLocation}
          disabled={status === 'loading'}
          className='btn btn-success btn-sm rounded-full'
        >
          {status === 'loading' ? 'Mencari lokasi...' : 'Izinkan Lokasi'}
        </button>
        <button
          type='button'
          onClick={dismissBanner}
          className='btn btn-ghost btn-sm'
        >
          Nanti saja
        </button>
      </div>
    </section>
  );
}
