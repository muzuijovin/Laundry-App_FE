import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Address } from '@/features/order/types/order.types';

interface UseAddressStore {
  addresses: Address[];
  addAddress: (address: Address) => void;
}

export const useAddressStore = create<UseAddressStore>()(
  persist(
    (set) => ({
      addresses: [],
      addAddress: (address) =>
        set((s) => ({ addresses: [address, ...s.addresses] })),
    }),
    { name: 'addresses' },
  ),
);