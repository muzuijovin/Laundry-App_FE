'use client';
import { BypassFilter } from '@/api/bypass-requests/getRequests';
import ProcessBypassDialog from '@/features/bypass-requests/components/processBypassDialog';
import useGetBypassRequests from '@/hooks/bypass-requests/useGetRequests';
import { capitalize } from '@/utils/capitalize';
import { tanggal } from '@/utils/localDate';
import { Asia } from '@/utils/localTime';
import { useState } from 'react';

export default function AdminBypassRequestsPage() {
  const [filter, setFilter] = useState<BypassFilter>({ page: 1, limit: 10 });
  const { data, isPending } = useGetBypassRequests(filter);
  const bypass = data?.data ?? [];

  return (
    <>
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <a href="/admin/bypass-requests">Daftar Bypass Request</a>
          </li>
        </ul>
      </div>
      <h1 className="lg:text-[28px] font-bold">Bypass Request</h1>
      <p>Kelola permintaan bypass saat jumlah item tidak sesuai.</p>
      <div className="mt-5 w-full bg-accent-soft h-15 rounded-t-2xl"></div>
      <div className="overflow-x-auto border border-base-content/5 bg-base-100 rounded-b-2xl">
        <table className="table">
          <thead>
            <tr>
              <th>No</th>
              <th>No. Pesanan</th>
              <th>Station</th>
              <th>Worker</th>
              <th>Alasan</th>
              <th>Diajukan</th>
              <th>Status</th>
              <th>Tindakan</th>
            </tr>
          </thead>
          <tbody>
            {bypass.map((b, i) => (
              <tr key={i}>
                <th>{i + 1}</th>
                <td className="font-semibold">
                  {b.stationProcess.order.orderNumber}
                </td>
                <td>{capitalize(b.stationProcess.station)}</td>
                <td>{b.requestedBy.user.fullName}</td>
                <td
                  className="line-clamp-2 max-w-xs wrap-break-word"
                  title={b.reason}
                >
                  {b.reason}
                </td>
                <td>
                  <p>{tanggal.format(new Date(b.createdAt))}</p>
                  <p className="label text-xs">{`${Asia.format(new Date(b.createdAt))} WIB`}</p>
                </td>
                <td>{capitalize(b.status)}</td>
                <td>
                  <div className="flex justify-center items-center">
                    {b.status === 'PENDING' ? (
                      <ProcessBypassDialog bypassId={b.id} />
                    ) : (
                      <button className="btn btn-xs bg-green-600 font-semibold text-white glass">
                        Detail
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
