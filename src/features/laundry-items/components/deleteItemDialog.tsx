'use client';

import { useRef } from 'react';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { LaundryItem } from '@/api/laundry-items/getLaundryItems';
import useDeleteLaundryItem from '@/hooks/laundry-items/useDeleteLaundryItem';
import { capitalize } from '@/utils/capitalize';

type Props = {
  item: LaundryItem;
};

export default function DeleteItemDialog({ item }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { mutate, isPending } = useDeleteLaundryItem(item.id);

  const handleDelete = () => {
    mutate(undefined, {
      onSuccess: () => {
        dialogRef.current?.close();
        toast.success('Item laundry berhasil dihapus');
      },
      onError: (err) => {
        const message =
          err instanceof AxiosError ? err.response?.data?.message : undefined;
        toast.error(message ?? 'Item laundry gagal dihapus');
      },
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="btn btn-error btn-sm"
      >
        Hapus
      </button>
      <dialog ref={dialogRef} className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Hapus item laundry?</h3>
          <p className="py-4 text-sm">
            Item <span className="font-semibold">{capitalize(item.name)}</span>{' '}
            akan dihapus dari katalog.
          </p>
          <div className="modal-action">
            <button
              type="button"
              className="btn"
              onClick={() => dialogRef.current?.close()}
            >
              Batal
            </button>
            <button
              type="button"
              className="btn btn-error"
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