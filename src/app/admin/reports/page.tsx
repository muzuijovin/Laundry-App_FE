'use client';

import { ReportFilter } from '@/api/reports/getEmployeePerformance';
import LoadError from '@/components/shared/LoadError';
import Loading from '@/components/shared/Loading';
import { ROLES } from '@/constants/roles';
import withAuthGuard from '@/hoc/withAuthGuard';
import { useGetOutlets } from '@/hooks/outlets/useGetOutlets';
import useGetEmployeePerformance from '@/hooks/reports/useGetEmployeePerformance';
import { useAuthStore } from '@/stores/auth.store';
import { capitalize } from '@/utils/capitalize';
import { useState } from 'react';
import { LuStore } from 'react-icons/lu';
import { VscDebugRestart } from 'react-icons/vsc';

function AdminReportsContent() {
  const { role } = useAuthStore();
  const [filter, setFilter] = useState<ReportFilter>({});
  const { data, isPending, isError, error, refetch, isRefetching } =
    useGetEmployeePerformance(filter);
  const { data: outlet = [] } = useGetOutlets(role === 'SUPER_ADMIN');

  const report = [...(data?.data ?? [])].sort(
    (a, b) => b.totalJobs - a.totalJobs,
  );

  const changeOutlet = (outletId?: string) => {
    setFilter((prev) => ({
      ...prev,
      outletId: outletId || undefined,
    }));
  };

  const changeStartDate = (startDate?: string) => {
    setFilter((prev) => ({
      ...prev,
      startDate: startDate || undefined,
    }));
  };

  const changeEndDate = (endDate?: string) => {
    setFilter((prev) => ({
      ...prev,
      endDate: endDate || undefined,
    }));
  };

  const reset = () => setFilter({});

  return (
    <>
      <h1 className="lg:text-[28px] font-bold">Laporan Performa Karyawan</h1>
      <p>
        {role === 'SUPER_ADMIN'
          ? 'Pantau produktivitas worker dan driver di seluruh outlet Wishy Washy'
          : 'Pantau produktivitas worker dan driver di outlet anda'}
      </p>
      <div className="mt-5 flex items-center justify-between gap-3 h-fit p-3 bg-accent-soft rounded-t-lg">
        <div className="flex gap-3">
          <div className={role === 'OUTLET_ADMIN' ? 'hidden' : ''}>
            <p className="text-black text-sm">Outlet</p>
            <select
              value={filter.outletId ?? ''}
              onChange={(e) => changeOutlet(e.target.value)}
              className="select w-60 mt-1"
            >
              <option value="">Semua outlet</option>
              {outlet.map((o: { id: string; name: string }) => (
                <option value={o.id} key={o.id}>
                  {o.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <p className="text-black text-sm">Periode (Tanggal Mulai)</p>
            <input
              type="date"
              value={filter.startDate ?? ''}
              max={filter.endDate}
              onChange={(e) => changeStartDate(e.target.value)}
              className="input w-60 mt-1"
            />
          </div>
          <div>
            <p className="text-black text-sm">Periode (Tanggal Akhir)</p>
            <input
              type="date"
              value={filter.endDate ?? ''}
              min={filter.startDate}
              onChange={(e) => changeEndDate(e.target.value)}
              className="input w-60 mt-1"
            />
          </div>
        </div>
        <button onClick={() => reset()} className="btn btn-error">
          Reset
          <VscDebugRestart />
        </button>
      </div>
      {isPending ? (
        <Loading />
      ) : isError ? (
        <LoadError
          error={error}
          isRetrying={isRefetching}
          onRetry={() => refetch()}
        />
      ) : (
        <>
          <div className="overflow-x-auto rounded-b-lg border border-base-content/5 bg-base-100">
            <table className="table">
              <thead>
                <tr>
                  <th>Peringkat</th>
                  <th>Nama</th>
                  <th>Role</th>
                  <th>Outlet</th>
                  <th>Station</th>
                  <th>Total Pekerjaan</th>
                </tr>
              </thead>
              <tbody>
                {report.length === 0 && (
                  <tr>
                    <td colSpan={6} className="font-semibold text-center">
                      Tidak ada data
                    </td>
                  </tr>
                )}
                {report.map((r, i) => (
                  <tr key={r.id}>
                    <th
                      className={`${i === 0 && r.totalJobs > 0 ? 'text-yellow-400' : ''}`}
                    >{`#${i + 1}`}</th>
                    <td>{r.fullName}</td>
                    <td>{capitalize(r.role)}</td>
                    <td>
                      <div className="flex gap-1 items-center">
                        <LuStore />
                        <p>{capitalize(r.outlet.district)}</p>
                      </div>
                    </td>
                    <td>{capitalize(r.station ?? '-')}</td>
                    <td>{r.totalJobs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h2 className="mt-2">
            Periode:{' '}
            <span className="font-semibold">
              {data?.meta.startDate ?? 'Awal'} -{' '}
              {data?.meta.endDate ?? 'Sekarang'}
            </span>
          </h2>
        </>
      )}
    </>
  );
}

export default withAuthGuard(AdminReportsContent, [
  ROLES.SUPER_ADMIN,
  ROLES.OUTLET_ADMIN,
]);
