'use client';

import { useRef } from 'react';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { Address } from '@/api/addresses/getAddresses';
import useDeleteAddress from '@/hooks/addresses/useDeleteAddress';

type Props = {
  address: Address;
};

export default function DeleteAddressDialog({ address }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { mutate, isPending } = useDeleteAddress(address.id);

  const handleDelete = () => {
    mutate(undefined, {
      onSuccess: () => {
        dialogRef.current?.close();
        toast.success('Alamat berhasil dihapus');
      },
      onError: (err) => {
        const message =
          err instanceof AxiosError ? err.response?.data?.message : undefined;
        toast.error(message ?? 'Alamat gagal dihapus');
      },
    });
  };

  return (
    <>
      <button
        type='button'
        onClick={() => dialogRef.current?.showModal()}
        className='btn btn-error btn-sm'
      >
        Hapus
      </button>
      <dialog ref={dialogRef} className='modal'>
        <div className='modal-box'>
          <h3 className='font-bold text-lg'>Hapus alamat?</h3>
          <p className='py-4 text-sm'>
            Alamat <span className='font-semibold'>{address.label}</span> akan
            dihapus dari daftar alamat kamu.
            {address.isPrimary &&
              ' Alamat terbaru lainnya akan otomatis menjadi alamat utama.'}
          </p>
          <div className='modal-action'>
            <button
              type='button'
              className='btn'
              onClick={() => dialogRef.current?.close()}
            >
              Batal
            </button>
            <button
              type='button'
              className='btn btn-error'
              disabled={isPending}
              onClick={handleDelete}
            >
              {isPending ? 'Menghapus...' : 'Ya, hapus'}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}