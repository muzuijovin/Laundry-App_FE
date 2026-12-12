'use client';

import { useState } from 'react';
import RequestPickupForm from '@/features/order/components/RequestPickupForm';
import PickupSuccessCard from '@/features/order/components/PickupSuccessCard';
import type { PickupOrder } from '@/features/order/types/order.types';

// TODO: bungkus withAuthGuard(..., [ROLES.CUSTOMER]) setelah GET /auth/me + sync session ada
export default function CustomerPickupPage() {
  const [order, setOrder] = useState<PickupOrder | null>(null);

  return (
    <main className="mx-auto max-w-xl p-4">
      <h1 className="mb-6 text-2xl font-bold">Request Pickup</h1>
      {order ? (
        <PickupSuccessCard order={order} />
      ) : (
        <RequestPickupForm onSuccess={setOrder} />
      )}
    </main>
  );
}