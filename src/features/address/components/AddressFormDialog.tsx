'use client';

import { useRef, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { FaPlus } from 'react-icons/fa';
import { IoLocationOutline } from 'react-icons/io5';
import { sortedProvinces } from '@/constants/provinces';
import { sortedCities } from '@/constants/cities';
import { sortedDistricts } from '@/constants/districts';
import { capitalize } from '@/utils/capitalize';
import LocationPicker from '@/components/shared/LocationPicker';
import { Address } from '@/api/addresses/getAddresses';
import {
  AddressInput,
  AddressOutput,
  addressSchema,
} from '@/features/address/validations/addressSchema';
import usePostNewAddress from '@/hooks/addresses/usePostNewAddress';
import usePatchAddress from '@/hooks/addresses/usePatchAddress';

type Props = {
  address?: Address;
};

const emptyValues: AddressInput = {
  label: '',
  recipientName: '',
  phone: '',
  addressLine: '',
  province: '',
  city: '',
  district: '',
  postalCode: '',
  latitude: undefined,
  longitude: undefined,
  isPrimary: false,
};

export default function AddressFormDialog({ address }: Props) {
  const isEdit = !!address;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const postAddress = usePostNewAddress();
  const patchAddress = usePatchAddress(address?.id ?? '');
  const isPending = postAddress.isPending || patchAddress.isPending;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors },
  } = useForm<AddressInput, unknown, AddressOutput>({
    resolver: zodResolver(addressSchema),
    defaultValues: emptyValues,
  });

  const latitude = useWatch({ control, name: 'latitude' });
  const longitude = useWatch({ control, name: 'longitude' });

  const openDialog = () => {
    reset(
      address
        ? {
            label: address.label,
            recipientName: address.recipientName,
            phone: address.phone,
            addressLine: address.addressLine,
            province: address.province,
            city: address.city,
            district: address.district,
            postalCode: address.postalCode ?? '',
            latitude: Number(address.latitude),
            longitude: Number(address.longitude),
            isPrimary: address.isPrimary,
          }
        : emptyValues,
    );
    setIsOpen(true);
    dialogRef.current?.showModal();
  };

  const closeDialog = () => dialogRef.current?.close();

  const onError = (err: Error) => {
    const message =
      err instanceof AxiosError ? err.response?.data?.message : undefined;
    toast.error(
      message ?? `Alamat gagal ${isEdit ? 'diperbarui' : 'ditambahkan'}`,
    );
  };

  const onSubmit = (data: AddressOutput) => {
    if (isEdit) {
      patchAddress.mutate(data, {
        onSuccess: () => {
          toast.success('Alamat berhasil diperbarui');
          closeDialog();
        },
        onError,
      });
      return;
    }

    postAddress.mutate(data, {
      onSuccess: () => {
        toast.success('Alamat berhasil ditambahkan');
        closeDialog();
      },
      onError,
    });
  };

  return (
    <>
      {isEdit ? (
        <button
          type='button'
          onClick={openDialog}
          className='btn btn-warning btn-sm'
        >
          Edit
        </button>
      ) : (
        <button type='button' onClick={openDialog} className='btn btn-primary'>
          Tambah Alamat
          <FaPlus />
        </button>
      )}
      <dialog
        ref={dialogRef}
        className='modal'
        onClose={() => setIsOpen(false)}
      >
        <div className='modal-box max-w-2xl'>
          <div className='flex gap-2 items-center text-lg'>
            <IoLocationOutline />
            <h3 className='font-bold'>
              {isEdit ? 'Edit Alamat' : 'Tambah Alamat Baru'}
            </h3>
          </div>
          {isOpen && (
            <form onSubmit={handleSubmit(onSubmit)} className='mt-2'>
              <div className='grid grid-cols-2 gap-3 max-md:grid-cols-1'>
                <fieldset className='fieldset'>
                  <legend className='fieldset-legend text-base'>
                    Label Alamat<span className='text-red-600'>*</span>
                  </legend>
                  <input
                    type='text'
                    className='input border w-full'
                    placeholder='Contoh: Rumah, Kantor'
                    {...register('label')}
                  />
                  <span className='label text-red-600'>
                    {errors?.label?.message}
                  </span>
                </fieldset>
                <fieldset className='fieldset'>
                  <legend className='fieldset-legend text-base'>
                    Nama Penerima<span className='text-red-600'>*</span>
                  </legend>
                  <input
                    type='text'
                    className='input border w-full'
                    placeholder='Ketik nama penerima...'
                    {...register('recipientName')}
                  />
                  <span className='label text-red-600'>
                    {errors?.recipientName?.message}
                  </span>
                </fieldset>
              </div>
              <fieldset className='fieldset'>
                <legend className='fieldset-legend text-base'>
                  Nomor Telepon<span className='text-red-600'>*</span>
                </legend>
                <input
                  type='text'
                  inputMode='numeric'
                  className='input border w-full'
                  placeholder='Contoh: 081234567890'
                  {...register('phone')}
                />
                <span className='label text-red-600'>
                  {errors?.phone?.message}
                </span>
              </fieldset>

              <LocationPicker
                latitude={latitude as number | undefined}
                longitude={longitude as number | undefined}
                onChange={(lat, lng) => {
                  setValue('latitude', lat, { shouldValidate: true });
                  setValue('longitude', lng, { shouldValidate: true });
                }}
              />
              <span className='label text-xs text-red-600'>
                {errors?.latitude?.message}
              </span>

              <fieldset className='fieldset'>
                <legend className='fieldset-legend text-base'>
                  Alamat Lengkap<span className='text-red-600'>*</span>
                </legend>
                <textarea
                  className='textarea h-20 w-full border'
                  placeholder='Ketik alamat lengkap...'
                  {...register('addressLine')}
                ></textarea>
                <span className='label text-red-600'>
                  {errors?.addressLine?.message}
                </span>
              </fieldset>
              <div className='grid grid-cols-2 gap-3 max-md:grid-cols-1'>
                <fieldset className='fieldset'>
                  <legend className='fieldset-legend text-base'>
                    Provinsi<span className='text-red-600'>*</span>
                  </legend>
                  <select
                    className='select border w-full'
                    {...register('province')}
                  >
                    <option value={''} disabled={true}>
                      Pilih provinsi
                    </option>
                    {sortedProvinces.map((p, i) => (
                      <option value={p} key={i}>
                        {capitalize(p)}
                      </option>
                    ))}
                  </select>
                  <span className='label text-red-600'>
                    {errors?.province?.message}
                  </span>
                </fieldset>
                <fieldset className='fieldset'>
                  <legend className='fieldset-legend text-base'>
                    Kota<span className='text-red-600'>*</span>
                  </legend>
                  <select
                    className='select border w-full'
                    {...register('city')}
                  >
                    <option value={''} disabled={true}>
                      Pilih kota
                    </option>
                    {sortedCities.map((c, i) => (
                      <option value={c} key={i}>
                        {capitalize(c)}
                      </option>
                    ))}
                  </select>
                  <span className='label text-red-600'>
                    {errors?.city?.message}
                  </span>
                </fieldset>
                <fieldset className='fieldset'>
                  <legend className='fieldset-legend text-base'>
                    Kecamatan<span className='text-red-600'>*</span>
                  </legend>
                  <select
                    className='select border w-full'
                    {...register('district')}
                  >
                    <option value={''} disabled={true}>
                      Pilih kecamatan
                    </option>
                    {sortedDistricts.map((d, i) => (
                      <option value={d} key={i}>
                        {capitalize(d)}
                      </option>
                    ))}
                  </select>
                  <span className='label text-red-600'>
                    {errors?.district?.message}
                  </span>
                </fieldset>
                <fieldset className='fieldset'>
                  <legend className='fieldset-legend text-base'>
                    Kode Pos
                  </legend>
                  <input
                    type='text'
                    inputMode='numeric'
                    className='input border w-full'
                    placeholder='Ketik kode pos'
                    {...register('postalCode')}
                  />
                  <span className='label'>Opsional</span>
                  <span className='label text-red-600'>
                    {errors?.postalCode?.message}
                  </span>
                </fieldset>
              </div>

              {!address?.isPrimary && (
                <label className='label mt-3 cursor-pointer'>
                  <input
                    type='checkbox'
                    className='toggle toggle-success [--border:1px]'
                    {...register('isPrimary')}
                  />
                  Jadikan alamat utama
                </label>
              )}

              <div className='modal-action'>
                <button type='button' className='btn' onClick={closeDialog}>
                  Batal
                </button>
                <button
                  type='submit'
                  className='btn btn-success'
                  disabled={isPending}
                >
                  {isPending ? 'Menyimpan...' : 'Simpan'}
                </button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
