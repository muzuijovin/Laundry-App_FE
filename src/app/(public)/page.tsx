'use client';

import { ROLES } from '@/constants/roles';
import { useAuthStore } from '@/stores/auth.store';
import { useGetLanding } from '@/hooks/landing/useGetLanding';
import { useUserLocation } from '@/features/landing/hooks/useUserLocation';
import LocationBanner from '@/features/landing/components/LocationBanner';
import HeroCarousel from '@/features/landing/components/HeroCarousel';
import NearestOutletCard from '@/features/landing/components/NearestOutletCard';
import HowItWorks from '@/features/landing/components/HowItWorks';
import LandingFooter from '@/features/landing/components/LandingFooter';

export default function PublicPage() {
  const isCustomer = useAuthStore((s) => s.role) === ROLES.CUSTOMER;
  const { coords, status } = useUserLocation();
  const { data, isError } = useGetLanding(coords);

  return (
    <>
      <main className='mx-auto w-full max-w-6xl space-y-12 px-8 py-10 max-lg:space-y-10 max-lg:px-6 max-md:space-y-6 max-md:px-4 max-md:py-4'>
        <LocationBanner />
        <HeroCarousel isLoggedIn={isCustomer} />
        {isError ? (
          <p className='text-sm text-error'>Gagal memuat data outlet</p>
        ) : (
          <NearestOutletCard
            outlet={data?.nearestOutlet ?? null}
            status={status}
          />
        )}
        <HowItWorks />
      </main>
      <LandingFooter />
    </>
  );
}
