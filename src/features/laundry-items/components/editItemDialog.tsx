'use client';

import { IoShirtOutline } from 'react-icons/io5';
import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { LaundryItem } from '@/api/laundry-items/getLaundryItems';
import {
  UpdateItemInput,
  UpdateItemOutput,
  updateItemSchema,
} from '@/features/laundry-items/validations/updateItemSchema';
import usePutItem from '@/hooks/laundry-items/usePutItem';
import { capitalize } from '@/utils/capitalize';

type Props = {
  item: LaundryItem;
};

export default function EditItemDialog({ item }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { mutate, isPending } = usePutItem(item.id);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateItemInput, unknown, UpdateItemOutput>({
    resolver: zodResolver(updateItemSchema),
  });

  const openDialog = () => {
    reset({ name: capitalize(item.name), isActive: item.isActive });
    dialogRef.current?.showModal();
  };

  const onSubmit = (data: UpdateItemOutput) => {
    mutate(data, {
      onSuccess: () => {
        toast.success('Item laundry berhasil diperbarui');
        dialogRef.current?.close();
      },
      onError: (err) => {
        const message =
          err instanceof AxiosError ? err.response?.data?.message : undefined;
        toast.error(message ?? 'Item laundry gagal diperbarui');
      },
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        className="btn btn-warning btn-sm"
      >
        Edit
      </button>
      <dialog ref={dialogRef} className="modal">
        <div className="modal-box">
          <div className="flex gap-2 items-center text-lg">
            <IoShirtOutline />
            <h3 className="font-bold">Edit Item Laundry</h3>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-4">
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Nama Item</legend>
              <input
                {...register('name')}
                type="text"
                className="input w-full [--border:1px]"
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
              <label className="label mt-3 cursor-pointer">
                <input
                  {...register('isActive')}
                  type="checkbox"
                  className="toggle toggle-success [--border:1px]"
                />
                Item aktif
              </label>
            </fieldset>
            <div className="modal-action">
              <button
                type="button"
                className="btn"
                onClick={() => dialogRef.current?.close()}
              >
                Batal
              </button>
              <button
                type="submit"
                className="btn btn-success"
                disabled={isPending}
              >
                {isPending ? 'Menyimpan...' : 'Simpan'}
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}
