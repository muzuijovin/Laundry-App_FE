'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { isAxiosError } from 'axios';
import usePostRequestPickup from '@/hooks/orders/usePostRequestPickup';
import { useAddressStore } from '@/stores/address.store';
import {
  requestPickupSchema,
  type RequestPickupInput,
  type RequestPickupOutput,
} from '../validations/requestPickupSchema';
import type { PickupOrder } from '../types/order.types';
import AddressSelect from './AddressSelect';
import PickupScheduleField from './PickupScheduleField';

const NO_OUTLET_MSG = 'There are no reachable outlets yet';

export default function RequestPickupForm({
  onSuccess,
}: {
  onSuccess: (order: PickupOrder) => void;
}) {
  // store persist dibaca dari localStorage, tunggu mounted agar tidak hydration mismatch
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const addresses = useAddressStore((s) => s.addresses);
  const [outletError, setOutletError] = useState('');
  const { mutate, isPending } = usePostRequestPickup();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RequestPickupInput, unknown, RequestPickupOutput>({
    resolver: zodResolver(requestPickupSchema),
    values: {
      addressId: addresses.find((a) => a.isPrimary)?.id ?? addresses[0]?.id ?? '',
      scheduledPickupAt: '',
    },
  });

  const onSubmit = (data: RequestPickupOutput) => {
    setOutletError('');
    mutate(data, {
      onSuccess,
      onError: (err) => {
        const msg = isAxiosError(err) ? err.response?.data?.message : undefined;
        if (msg === NO_OUTLET_MSG)
          return setOutletError(
            'Belum ada outlet yang menjangkau alamat ini. Coba alamat lain.',
          );
        toast.error(msg ?? 'Request pickup gagal');
      },
    });
  };

  if (!mounted) return <div className="skeleton h-40 w-full" />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <section>
        <h2 className="mb-2 font-semibold">1. Pilih alamat</h2>
        <Controller
          name="addressId"
          control={control}
          render={({ field }) => (
            <AddressSelect
              addresses={addresses}
              value={field.value}
              onChange={(id) => {
                setOutletError('');
                field.onChange(id);
              }}
              error={errors.addressId?.message ?? outletError}
            />
          )}
        />
      </section>

      <section>
        <h2 className="mb-2 font-semibold">2. Jadwal pickup</h2>
        <Controller
          name="scheduledPickupAt"
          control={control}
          render={({ field }) => (
            <PickupScheduleField
              value={field.value}
              onChange={field.onChange}
              error={errors.scheduledPickupAt?.message}
            />
          )}
        />
      </section>

      <button
        type="submit"
        className="btn btn-primary"
        disabled={isPending || addresses.length === 0}
      >
        {isPending ? 'Memproses...' : 'Request Pickup'}
      </button>
    </form>
  );
}