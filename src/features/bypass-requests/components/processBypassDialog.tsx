'use client';

import { useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  BypassHandleInput,
  BypassHandleOutput,
  bypassHandleSchema,
} from '../validations/approvalSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import { IoGitPullRequestOutline } from 'react-icons/io5';
import useGetDetailRequest from '@/hooks/bypass-requests/useGetDetailRequest';
import { tanggal } from '@/utils/localDate';
import { Asia } from '@/utils/localTime';
import { capitalize } from '@/utils/capitalize';
import {
  useApproveRequest,
  useRejectRequest,
} from '@/hooks/bypass-requests/useProcessRequest';

export default function ProcessBypassDialog({
  bypassId,
}: {
  bypassId: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const approve = useApproveRequest();
  const reject = useRejectRequest();
  const isProcessing = approve.isPending || reject.isPending;
  const [isOpen, setIsOpen] = useState(false);
  const { data: bypass, isPending: isLoading } = useGetDetailRequest(
    bypassId,
    isOpen,
  );

  const openDialog = () => {
    setIsOpen(true);
    dialogRef.current?.showModal();
  };

  const rows = useMemo(() => {
    if (!bypass) return [];

    const map = new Map<
      string,
      { name: string; admin: number; worker: number }
    >();

    for (const { laundryItem, quantity } of bypass.stationProcess.order.items)
      map.set(laundryItem.id, {
        name: laundryItem.name,
        admin: quantity,
        worker: 0,
      });

    for (const { laundryItem, quantity } of bypass.stationProcess.items) {
      const row = map.get(laundryItem.id);
      if (row) row.worker = quantity;
      else
        map.set(laundryItem.id, {
          name: laundryItem.name,
          admin: 0,
          worker: quantity,
        });
    }

    return [...map.values()].map((r) => ({ ...r, diff: r.worker - r.admin }));
  }, [bypass]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BypassHandleInput, unknown, BypassHandleOutput>({
    resolver: zodResolver(bypassHandleSchema),
  });

  const closeDialog = () => {
    reset();
    dialogRef.current?.close();
  };

  const submit = (action: 'approve' | 'reject') =>
    handleSubmit((data) => {
      const mutation = action === 'approve' ? approve : reject;

      mutation.mutate(
        { bypassId, adminNote: data.adminNote },
        {
          onSuccess: () => {
            toast.success(
              action === 'approve'
                ? 'Bypass request berhasil disetujui'
                : 'Bypass request berhasil ditolak',
            );
            closeDialog();
          },
          onError: (err) => {
            const message =
              err instanceof AxiosError
                ? err.response?.data?.message
                : undefined;
            toast.error(message ?? 'Bypass request gagal diproses');
          },
        },
      );
    })();

  return (
    <>
      <button
        type="button"
        onClick={() => openDialog()}
        className="btn btn-xs bg-amber-600 font-semibold text-white glass"
      >
        Tinjau
      </button>
      <dialog
        ref={dialogRef}
        className="modal"
        onClose={() => {
          reset();
          setIsOpen(false);
        }}
      >
        <div className="modal-box">
          <div className="flex gap-2 items-center text-lg">
            <IoGitPullRequestOutline />
            <h3 className="font-bold text-accent-text">
              Tinjau Bypass Request
            </h3>
          </div>
          {isLoading || !bypass ? (
            <span className="loading loading-spinner loading-md" />
          ) : (
            <>
              <h1 className="mt-2">
                No. Pesanan:{' '}
                <span className="font-semibold">
                  {bypass.stationProcess.order.orderNumber}
                </span>
              </h1>
              <p className="mt-1">
                Worker: {bypass.requestedBy.user.fullName} •{' '}
                <span className="text-gray-600">
                  {tanggal.format(new Date(bypass.createdAt))} |{' '}
                  {Asia.format(new Date(bypass.createdAt))} WIB
                </span>
              </p>
              <div className="-mx-6 px-6 pb-4 border-b border-base-300" />
              <p className="my-2 font-semibold">Jumlah Item</p>
              <div className="overflow-x-auto border rounded-lg">
                <table className="table table-sm">
                  <thead>
                    <tr className="text-xs">
                      <th>No</th>
                      <th>Item</th>
                      <th>Input Admin</th>
                      <th>Input Worker</th>
                      <th>Selisih</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r, i) => (
                      <tr
                        key={r.name}
                        className={r.diff !== 0 ? 'bg-error/10' : ''}
                      >
                        <th>{i + 1}</th>
                        <td
                          className={
                            r.diff !== 0 ? 'font-semibold text-error' : ''
                          }
                        >
                          {capitalize(r.name)}
                        </td>
                        <td>{r.admin}</td>
                        <td className="font-semibold">{r.worker}</td>
                        <td>
                          {r.diff === 0 ? (
                            0
                          ) : (
                            <span className="badge badge-sm badge-error badge-soft">
                              {r.diff > 0 ? `+${r.diff}` : r.diff}
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 font-semibold">Alasan Worker</p>
              <div className="mt-1 p-2 w-full border rounded-md max-h-40 overflow-y-auto whitespace-pre-line wrap-break-word">
                <p>{bypass.reason}</p>
              </div>
              <p className="mt-3 font-semibold">Catatan Admin</p>
              <textarea
                className="mt-1 textarea w-full bg-gray-100"
                placeholder="Jelaskan hasil pengecekan atau tindakan yang diambil..."
                {...register('adminNote')}
              ></textarea>
              <label className="label text-xs text-red-600">
                {errors.adminNote?.message}
              </label>
              <div className="-mx-6 px-6 pb-4 border-b border-base-300" />
              <div className="mt-3 flex justify-between">
                <button
                  type="button"
                  onClick={() => closeDialog()}
                  className="btn btn-sm bg-amber-500 text-white"
                >
                  Batalkan
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => submit('reject')}
                    disabled={isProcessing}
                    className="btn btn-sm bg-red-600 text-white"
                  >
                    Tolak{' '}
                    {reject.isPending && (
                      <span className="loading loading-spinner loading-xs"></span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => submit('approve')}
                    disabled={isProcessing}
                    className="btn btn-sm bg-green-600 text-white"
                  >
                    Setujui{' '}
                    {approve.isPending && (
                      <span className="loading loading-spinner loading-xs"></span>
                    )}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
