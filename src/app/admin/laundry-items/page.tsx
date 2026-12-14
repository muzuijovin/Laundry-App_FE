'use client';

import { IoCloseCircleSharp, IoCheckmarkCircleSharp } from 'react-icons/io5';
import { FaDatabase, FaPlus } from 'react-icons/fa';
import { MdNavigateNext, MdNavigateBefore } from 'react-icons/md';
import { useEffect, useState } from 'react';
import { ItemFiler } from '@/api/laundry-items/getLaundryItems';
import useGetLaundryItems from '@/hooks/laundry-items/useGetLaundryItems';
import { capitalize } from '@/utils/capitalize';
import { Asia } from '@/utils/localTime';
import { tanggal } from '@/utils/localDate';
import CreateNewItemDialog from '@/features/laundry-items/components/createNewItemDialog';
import EditItemDialog from '@/features/laundry-items/components/editItemDialog';
import DeleteItemDialog from '@/features/laundry-items/components/deleteItemDialog';
import withAuthGuard from '@/hoc/withAuthGuard';
import { ROLES } from '@/constants/roles';

const sortOptions = [
  {
    label: 'Nama (A - Z)',
    value: 'name:asc',
  },
  {
    label: 'Nama (Z - A)',
    value: 'name:desc',
  },
];

function AdminLaundryItemsPage() {
  const [filter, setFilter] = useState<ItemFiler>({ page: 1, limit: 10 });
  const { data, isPending } = useGetLaundryItems(filter);
  const item = data?.data ?? [];
  const meta = data?.meta;

  const changeSort = (value: string) => {
    const [sortBy, order] = value.split(':');
    setFilter((prev) => ({ ...prev, sortBy, order }));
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

  useEffect(() => {
    if (meta && meta.totalPages > 0 && filter.page > meta.totalPages) {
      setFilter((prev) => ({ ...prev, page: meta.totalPages }));
    }
  }, [meta, filter.page]);

  return (
    <>
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <span>Master Data</span>
          </li>
          <li>
            <span className="text-blue-700 font-semibold">Laundry Item</span>
          </li>
        </ul>
      </div>
      <h1 className="lg:text-[28px] font-bold">Katalog Laundry Item</h1>
      <p>
        Kelola daftar katalog jenis pakaian untuk pencatatan laundry kiloan &
        satuan.
      </p>
      <div className="mt-5 flex justify-end">
        <CreateNewItemDialog />
      </div>
      <div className="mt-5 h-fit p-3 bg-accent-soft rounded-t-xl">
        <div className="flex gap-10 items-center">
          <div className="flex gap-2 items-center">
            <FaDatabase />
            <p>
              Jumlah item :{' '}
              <span className="font-semibold">{meta?.total ?? 0} items</span>
            </p>
          </div>
          <select
            onChange={(e) => changeSort(e.target.value)}
            className="select w-60"
          >
            {sortOptions.map((s: { label: string; value: string }) => (
              <option key={s.label} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="overflow-x-auto rounded-b-xl border bg-base-100">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>No</th>
              <th>Name</th>
              <th>Aktif</th>
              <th>Dibuat</th>
              <th>Tindakan</th>
            </tr>
          </thead>
          <tbody>
            {!isPending && item.length === 0 && (
              <tr>
                <td colSpan={5} className="font-semibold text-center">
                  Tidak ada data
                </td>
              </tr>
            )}
            {item.map((l, i) => (
              <tr key={l.id}>
                <th>{((meta?.page ?? 1) - 1) * (meta?.limit ?? 10) + i + 1}</th>
                <td>{capitalize(l.name)}</td>
                <td className="text-xl">
                  {l.isActive ? (
                    <IoCheckmarkCircleSharp className="text-green-500" />
                  ) : (
                    <IoCloseCircleSharp className="text-red-500" />
                  )}
                </td>
                <td>
                  <p>{tanggal.format(new Date(l.createdAt))}</p>
                  <label className="label">
                    {Asia.format(new Date(l.createdAt))} WIB
                  </label>
                </td>
                <td>
                  <div className="flex gap-2">
                    <EditItemDialog item={l} />
                    <DeleteItemDialog item={l} />
                  </div>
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

export default withAuthGuard(AdminLaundryItemsPage, [
  ROLES.SUPER_ADMIN,
  ROLES.OUTLET_ADMIN,
]);
