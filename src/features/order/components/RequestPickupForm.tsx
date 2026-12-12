'use client';

import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { isAxiosError } from 'axios';
import usePostRequestPickup from '@/hooks/orders/usePostRequestPickup';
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

  const [outletError, setOutletError] = useState('');
  const { mutate, isPending } = usePostRequestPickup();

 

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
}