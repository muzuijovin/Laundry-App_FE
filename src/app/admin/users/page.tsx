'use client';

import { IoCloseCircleSharp, IoCheckmarkCircleSharp } from 'react-icons/io5';
import { MdNavigateNext, MdNavigateBefore } from 'react-icons/md';
import { VscDebugRestart } from 'react-icons/vsc';
import { useState } from 'react';
import { UserFilter } from '@/api/users/getUsers';
import useGetUsers from '@/hooks/users/useGetUsers';
import { capitalize } from '@/utils/capitalize';
import { tanggal } from '@/utils/localDate';
import { Asia } from '@/utils/localTime';
import { useGetOutlets } from '@/hooks/outlets/useGetOutlets';
import {
  roleOptions,
  sortOptions,
  stationOptions,
} from '@/features/user/components/filterOptions';
import AccountCards from '@/features/user/components/accountCards';
import Link from 'next/link';
import DeleteUserDialog from '@/features/user/components/deleteUserDialog';
import withAuthGuard from '@/hoc/withAuthGuard';
import { ROLES } from '@/constants/roles';
import { useAuthStore } from '@/stores/auth.store';

function AdminUsersPage() {
  const { role } = useAuthStore();
  const [filter, setFilter] = useState<UserFilter>({ page: 1, limit: 10 });
  const resetFilter: UserFilter = { page: 1, limit: 10 };
  const { data: outlet = [] } = useGetOutlets(role === ROLES.SUPER_ADMIN);
  const { data, isPending } = useGetUsers(filter);

  const users = data?.data ?? [];
  const meta = data?.meta;
  const visibleRoleOptions =
    role === ROLES.OUTLET_ADMIN
      ? roleOptions.filter((r) => r.value !== 'CUSTOMER')
      : roleOptions;

  const changeSort = (value: string) => {
    const [sortBy, order] = value.split(':');
    setFilter((prev) => ({ ...prev, sortBy, order, page: 1 }));
  };

  const changeRole = (role?: string) => {
    setFilter((prev) => ({
      ...prev,
      role,
      station: undefined,
      outletId: role && role !== 'CUSTOMER' ? prev.outletId : undefined,
      page: 1,
    }));
  };

  const changeStation = (station?: string) => {
    setFilter((prev) => ({
      ...prev,
      role: 'WORKER',
      station: station || undefined,
      page: 1,
    }));
  };

  const changeOutlet = (outletId?: string) => {
    setFilter((prev) => ({
      ...prev,
      outletId: outletId || undefined,
      role: prev.role === 'CUSTOMER' ? undefined : prev.role,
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
            <span>Direktori Pengguna</span>
          </li>
        </ul>
      </div>
      <h1 className="lg:text-[28px] font-bold">Daftar Pengguna</h1>
      <p>
        {role === ROLES.SUPER_ADMIN
          ? 'Kelola akun pelanggan dan staf di semua outlet, mulai dari Outlet Admin, Worker, hingga Driver.'
          : 'Lihat daftar staf yang bertugas di outlet kamu, beserta role dan station masing-masing.'}
      </p>
      <div className="mt-5 flex justify-between">
        <AccountCards role={role} />
      </div>
      <div className="mt-5 w-full h-fit p-3 bg-white border rounded-t-xl">
        <div className="flex items-center gap-3">
          {visibleRoleOptions.map((r) => (
            <button
              value={r.value}
              key={r.label}
              onClick={() => changeRole(r.value)}
              className={`btn rounded-md ${filter.role === r.value ? 'btn-info' : 'btn-outline'}`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>
      <div className="flex justify-between w-full h-fit p-3 bg-accent-soft">
        <div className="flex gap-3">
          <select
            className={`select w-60 ${role === 'OUTLET_ADMIN' ? 'hidden' : ''}`}
            disabled={filter.role === 'CUSTOMER' || filter.role === undefined}
            value={filter.outletId ?? ''}
            onChange={(e) => changeOutlet(e.target.value)}
          >
            <option value="">Semua outlet</option>
            {outlet.map((o: { id: string; name: string }) => (
              <option value={o.id} key={o.id}>
                {o.name}
              </option>
            ))}
          </select>
          <select
            className="select w-60"
            disabled={filter.role !== 'WORKER'}
            value={filter.station ?? ''}
            onChange={(e) => changeStation(e.target.value)}
          >
            {stationOptions.map((s) => (
              <option key={s.label} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          <select
            className="select w-60"
            value={`${filter.sortBy ?? 'createdAt'}:${filter.order ?? 'desc'}`}
            onChange={(e) => changeSort(e.target.value)}
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <button onClick={() => reset()} className="btn btn-error">
          Reset
          <VscDebugRestart />
        </button>
      </div>
      <div className="overflow-x-auto rounded-b-xl border bg-base-100">
        <table className="table">
          <thead>
            <tr>
              <th>No</th>
              <th>Nama & Email</th>
              <th>Nomor Telepon</th>
              <th>Role</th>
              <th>Station</th>
              <th>Outlet</th>
              <th>Terdaftar</th>
              <th>Terverifikasi</th>
              {role === 'SUPER_ADMIN' && <th>Tindakan</th>}
            </tr>
          </thead>
          <tbody>
            {!isPending && users.length === 0 && (
              <tr>
                <td
                  colSpan={role === 'SUPER_ADMIN' ? 9 : 8}
                  className="font-semibold text-center"
                >
                  Tidak ada data
                </td>
              </tr>
            )}
            {users?.map((u, i) => (
              <tr key={u.id}>
                <th>{(filter.page - 1) * (filter.limit ?? 10) + i + 1}</th>
                <td>
                  <div className="flex gap-2">
                    <div className="avatar">
                      <div className="w-10 rounded-full">
                        <img
                          alt="Foto Profil"
                          src={u.avatarUrl ?? '/profile.svg'}
                        />
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold">{u.fullName}</p>
                      <p className="label">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td>{u.phone ?? '-'}</td>
                <td className="font-semibold">{capitalize(u.role)}</td>
                <td>
                  {u.employee?.station ? capitalize(u.employee.station) : '-'}
                </td>
                <td>{u.employee?.outlet?.name ?? '-'}</td>
                <td>
                  <p>{tanggal.format(new Date(u.createdAt))}</p>
                  <p className="label">
                    {Asia.format(new Date(u.createdAt))} WIB
                  </p>
                </td>
                <td className="text-2xl">
                  {u.emailVerifiedAt ? (
                    <IoCheckmarkCircleSharp className="text-green-500" />
                  ) : (
                    <IoCloseCircleSharp className="text-red-500" />
                  )}
                </td>
                {role === 'SUPER_ADMIN' && (
                  <td>
                    {u.role !== 'CUSTOMER' ? (
                      <div className="flex justify-center items-center gap-2 text-xs">
                        <Link
                          className="bg-green-500 text-white px-2 py-1 rounded-sm glass"
                          href={`/admin/employees/${u.employee?.id}/edit`}
                        >
                          Edit
                        </Link>
                        <DeleteUserDialog userId={u.id} fullName={u.fullName} />
                      </div>
                    ) : (
                      <p className="text-center">-</p>
                    )}
                  </td>
                )}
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

export default withAuthGuard(AdminUsersPage, [
  ROLES.SUPER_ADMIN,
  ROLES.OUTLET_ADMIN,
]);
