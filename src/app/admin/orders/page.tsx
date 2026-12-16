'use client';

import { OrderFilter } from '@/api/orders/getOrders';
import {
  paymentOptions,
  sortOptions,
  statusOptions,
} from '@/features/order/components/filterOptions';
import LaundryCards from '@/features/order/components/laundryCards';
import useGetOrders from '@/hooks/orders/useGetOrders';
import { useGetOutlets } from '@/hooks/outlets/useGetOutlets';
import { useAuthStore } from '@/stores/auth.store';
import { capitalize } from '@/utils/capitalize';
import { useState } from 'react';
import { VscDebugRestart } from 'react-icons/vsc';
import { LuStore } from 'react-icons/lu';
import { rupiah } from '@/utils/idr';
import { Asia } from '@/utils/localTime';
import { IoCloseCircleSharp, IoCheckmarkCircleSharp } from 'react-icons/io5';
import { MdNavigateNext, MdNavigateBefore } from 'react-icons/md';
import { tanggal } from '@/utils/localDate';
import withAuthGuard from '@/hoc/withAuthGuard';
import { ROLES } from '@/constants/roles';

function AdminOrdersPage() {
  const [filter, setFilter] = useState<OrderFilter>({ page: 1, limit: 10 });
  const resetFilter: OrderFilter = { page: 1, limit: 10 };
  const { role } = useAuthStore();
  const { data: outlet = [] } = useGetOutlets(role === 'SUPER_ADMIN');
  const { data, isPending, isError } = useGetOrders(filter);

  const orders = data?.data ?? [];
  const meta = data?.meta;

  const changeSort = (value: string) => {
    const [sortBy, order] = value.split(':');
    setFilter((prev) => ({ ...prev, sortBy, order, page: 1 }));
  };

  const changeOutlet = (outletId: string) => {
    setFilter((prev) => ({
      ...prev,
      outletId: outletId || undefined,
      page: 1,
    }));
  };

  const changeStatus = (status: string) => {
    setFilter((prev) => ({
      ...prev,
      status: status || undefined,
      page: 1,
    }));
  };

  const changePaidStatus = (isPaid: string) => {
    setFilter((prev) => ({
      ...prev,
      isPaid: isPaid || undefined,
      page: 1,
    }));
  };

  const changeDate = (date: string) => {
    setFilter((prev) => ({
      ...prev,
      date: date || undefined,
      page: 1,
    }));
  };

  const nextPage = () => {
    setFilter((prev) => ({
      ...prev,
      page: prev.page + 1,
    }));
  };

  const previousPage = () => {
    setFilter((prev) => ({
      ...prev,
      page: prev.page - 1,
    }));
  };

  const reset = () => setFilter(resetFilter);

  return (
    <>
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <span>Daftar Pesanan</span>
          </li>
        </ul>
      </div>
      <h1 className="lg:text-[28px] font-bold">Daftar Pesanan Laundry</h1>
      <p>
        {role === 'SUPER_ADMIN'
          ? 'Pantau pesanan dari semua outlet berdasarkan status, petugas, dan waktu proses.'
          : 'Pantau pesanan di outlet kamu berdasarkan status, petugas, dan waktu proses.'}
      </p>
      <div className="mt-5 flex justify-between">
        <LaundryCards />
      </div>
      <div className="mt-5 w-full h-fit p-3 flex justify-between bg-white border rounded-t-xl">
        <div className="flex gap-3 items-center">
          <select
            value={filter.outletId ?? ''}
            disabled={role === 'OUTLET_ADMIN'}
            onChange={(e) => changeOutlet(e.target.value)}
            className={`select w-60 bg-accent-soft ${role === 'OUTLET_ADMIN' ? 'hidden' : ''}`}
          >
            <option value="">Semua Outlet</option>
            {outlet.map((o: { id: string; name: string }) => (
              <option key={o.id} value={o.id}>
                {o.name}
              </option>
            ))}
          </select>
          <select
            value={filter.status ?? ''}
            onChange={(e) => changeStatus(e.target.value)}
            className="select w-60 bg-accent-soft"
          >
            {statusOptions.map((s) => (
              <option key={s.label} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          <select
            value={filter.isPaid ?? ''}
            onChange={(e) => changePaidStatus(e.target.value)}
            className="select w-60 bg-accent-soft"
          >
            {paymentOptions.map((p) => (
              <option key={p.label} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
          <select
            value={`${filter.sortBy ?? 'createdAt'}:${filter.order ?? 'desc'}`}
            onChange={(e) => changeSort(e.target.value)}
            className="select w-60 bg-accent-soft"
          >
            {sortOptions.map((s) => (
              <option key={s.label} value={`${s.sortBy}:${s.order}`}>
                {s.label}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={filter.date ?? ''}
            onChange={(e) => changeDate(e.target.value)}
            className="input w-60 bg-accent-soft"
          />
        </div>
        <button onClick={() => reset()} className="btn btn-error">
          Reset
          <VscDebugRestart />
        </button>
      </div>
      <div className="overflow-x-auto rounded-b-xl border-b border-x bg-base-100">
        <table className="table">
          <thead>
            <tr>
              <th>No</th>
              <th>No. Pesanan</th>
              <th>Customer</th>
              <th>Outlet</th>
              <th>Berat (kg)</th>
              <th>Biaya</th>
              <th>Status</th>
              <th>Terbayar</th>
              <th>Dibuat</th>
            </tr>
          </thead>
          <tbody>
            {!isPending && orders.length === 0 && (
              <tr>
                <td colSpan={9} className="font-semibold text-center">
                  Tidak ada data
                </td>
              </tr>
            )}
            {orders.map((o, i) => (
              <tr key={o.id}>
                <td>{(filter.page - 1) * (filter.limit ?? 10) + i + 1}</td>
                <td className="font-semibold">{o.orderNumber}</td>
                <td>
                  <p className="text-sm">{o.address.recipientName}</p>
                  <label className="text-xs label">{o.address.phone}</label>
                </td>
                <td>
                  <div className="flex gap-1 items-center">
                    <LuStore />
                    <p>{capitalize(o.outlet.district)}</p>
                  </div>
                </td>
                <td>{o.totalWeightKg ?? '-'}</td>
                <td>
                  {o.totalPrice !== null ? rupiah.format(o.totalPrice) : '-'}
                </td>
                <td>
                  {statusOptions.find((s) => s.value === o.status)?.label ??
                    capitalize(o.status)}
                </td>
                <td className="text-2xl">
                  {o.paidAt ? (
                    <IoCheckmarkCircleSharp className="text-green-500" />
                  ) : (
                    <IoCloseCircleSharp className="text-red-500" />
                  )}
                </td>
                <td>
                  <p>{tanggal.format(new Date(o.createdAt))}</p>
                  <label className="text-xs label">
                    {Asia.format(new Date(o.createdAt))} WIB
                  </label>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2 flex justify-end">
        <div className="flex gap-3 items-center">
          <button
            onClick={() => previousPage()}
            disabled={filter.page === 1}
            className="btn btn-warning btn-sm btn-circle text-2xl"
          >
            <MdNavigateBefore />
          </button>
          <p>{`Halaman ${filter.page} / ${meta?.totalPages || 1} `}</p>
          <button
            onClick={() => nextPage()}
            disabled={filter.page >= (meta?.totalPages ?? 1)}
            className="btn btn-warning btn-sm btn-circle text-2xl"
          >
            <MdNavigateNext />
          </button>
        </div>
      </div>
    </>
  );
}

export default withAuthGuard(AdminOrdersPage, [
  ROLES.SUPER_ADMIN,
  ROLES.OUTLET_ADMIN,
]);
