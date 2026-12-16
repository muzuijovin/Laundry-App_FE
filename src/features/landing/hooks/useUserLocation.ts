import { useCallback, useEffect } from 'react';
import { useLocationStore } from '@/stores/location.store';

// "Nanti saja" hanya berlaku selama tab/sesi browser ini
const DISMISS_KEY = 'location-banner-dismissed';

export function useUserLocation() {
  const coords = useLocationStore((s) => s.coords);
  const status = useLocationStore((s) => s.status);
  const isBannerDismissed = useLocationStore((s) => s.isBannerDismissed);

  // memunculkan prompt izin lokasi dari browser
  const requestLocation = useCallback(() => {
    const { setCoords, setStatus } = useLocationStore.getState();

    if (!navigator.geolocation) {
      setStatus('unsupported');
      return;
    }

    setStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setStatus('granted');
      },
      () => setStatus('denied'),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }, []);

  const dismissBanner = useCallback(() => {
    sessionStorage.setItem(DISMISS_KEY, '1');
    useLocationStore.getState().setBannerDismissed(true);
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem(DISMISS_KEY))
      useLocationStore.getState().setBannerDismissed(true);

    // kalau izin sudah pernah diberikan, ambil lokasi tanpa prompt
    navigator.permissions
      ?.query({ name: 'geolocation' })
      .then((result) => {
        const { status, setStatus } = useLocationStore.getState();
        if (result.state === 'granted' && status === 'idle') requestLocation();
        if (result.state === 'denied') setStatus('denied');
      })
      .catch(() => {});
  }, [requestLocation]);

  return { coords, status, isBannerDismissed, requestLocation, dismissBanner };
}