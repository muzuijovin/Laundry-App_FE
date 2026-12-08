'use client';

import { IoShirtOutline } from 'react-icons/io5';
import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { FaPlus } from 'react-icons/fa';
import {
  CreateItemInput,
  CreateItemOutput,
  createItemSchema,
} from '@/features/laundry-items/validations/createItemSchema';
import usePostNewItem from '@/hooks/laundry-items/usePostNewItem';

export default function CreateNewItemDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { mutate, isPending } = usePostNewItem();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateItemInput, unknown, CreateItemOutput>({
    resolver: zodResolver(createItemSchema),
    defaultValues: { name: '' },
  });

  const closeDialog = () => {
    reset();
    dialogRef.current?.close();
  };

  const onSubmit = (data: CreateItemOutput) => {
    mutate(data, {
      onSuccess: () => {
        toast.success('Item laundry berhasil ditambahkan');
        closeDialog();
      },
      onError: (err) => {
        const message =
          err instanceof AxiosError ? err.response?.data?.message : undefined;
        toast.error(message ?? 'Item laundry gagal ditambahkan');
      },
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="btn btn-success"
      >
        Tambah Item
        <FaPlus />
      </button>
      <dialog ref={dialogRef} className="modal" onClose={() => reset()}>
        <div className="modal-box">
          <div className="flex gap-2 items-center text-lg">
            <IoShirtOutline />
            <h3 className="font-bold">Tambah Item Laundry</h3>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-4">
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base">Nama Item</legend>
              <input
                {...register('name')}
                type="text"
                className="input w-full [--border:1px]"
                placeholder="Contoh: Kemeja"
                autoFocus
              />
              {errors.name && (
                <p className="text-red-500 text-xs">{errors.name.message}</p>
              )}
            </fieldset>
            <div className="modal-action">
              <button type="button" className="btn" onClick={closeDialog}>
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
