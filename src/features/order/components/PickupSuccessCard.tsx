import Link from 'next/link';
import { jadwalPickup } from '@/utils/localDateTime';
import type { PickupOrder } from '../types/order.types';

export default function PickupSuccessCard({ order }: { order: PickupOrder }) {
  return (
    <div className="card card-border p-6 text-center">
      <h2 className="text-xl font-bold">Pickup berhasil dijadwalkan</h2>
      <p className="mt-2 font-mono">{order.orderNumber}</p>
      <dl className="mt-4 space-y-1 text-sm">
        <div>
          Outlet: <b>{order.outlet.name}</b> ({order.distanceKm} km)
        </div>
        <div>
          Jadwal: <b>{jadwalPickup.format(new Date(order.scheduledPickupAt))}</b>
        </div>
      </dl>
      <Link href="/orders" className="btn btn-primary mt-6">
        Lihat pesanan saya
      </Link>
    </div>
  );
}