import { create } from 'zustand';
import { UserCoords } from '@/api/landing/getLanding';

export type LocationStatus =
  | 'idle'
  | 'loading'
  | 'granted'
  | 'denied'
  | 'unsupported';

interface UseLocationStore {
  coords: UserCoords | null;
  status: LocationStatus;
  isBannerDismissed: boolean;
  setCoords: (coords: UserCoords) => void;
  setStatus: (status: LocationStatus) => void;
  setBannerDismissed: (value: boolean) => void;
}

// disimpan di store supaya header & landing page memakai lokasi yang sama
export const useLocationStore = create<UseLocationStore>((set) => ({
  coords: null,
  status: 'idle',
  isBannerDismissed: false,
  setCoords: (coords) => set({ coords }),
  setStatus: (status) => set({ status }),
  setBannerDismissed: (value) => set({ isBannerDismissed: value }),
}));