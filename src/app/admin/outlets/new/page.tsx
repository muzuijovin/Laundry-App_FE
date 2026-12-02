'use client';

import { LuPhoneCall, LuStore } from 'react-icons/lu';
import { RiTruckLine } from 'react-icons/ri';
import { PiSealCheckBold } from 'react-icons/pi';
import { IoLocationOutline } from 'react-icons/io5';
import { sortedCities } from '@/constants/cities';
import { sortedProvinces } from '@/constants/provinces';
import { capitalize } from '@/utils/capitalize';
import { sortedDistricts } from '@/constants/districts';
import LocationPicker from '@/components/shared/LocationPicker';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CreateOutletInput,
  CreateOutletOutput,
  createOutletSchema,
} from '@/features/outlet/validations/createOutletSchema';
import usePostNewOutlet from '@/hooks/outlets/usePostNewOutlet';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import ConfirmSubmitDialog from '@/features/outlet/components/ConfirmSubmitDialog';

export default function NewOutlet() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    trigger,
    setValue,
    control,
    formState: { errors },
  } = useForm<CreateOutletInput, unknown, CreateOutletOutput>({
    resolver: zodResolver(createOutletSchema),
    defaultValues: {
      pricePerKg: 8000,
      deliveryFeePerKm: 10000,
      serviceRadiusKm: 1,
      isActive: true,
      province: '',
      city: '',
      district: '',
    },
  });
  const radius = useWatch({ control, name: 'serviceRadiusKm' });
  const latitude = useWatch({ control, name: 'latitude' });
  const longitude = useWatch({ control, name: 'longitude' });
  const district = watch('district');

  const { mutate, isPending } = usePostNewOutlet();

  const onSubmit = (data: CreateOutletOutput) => {
    mutate(data, {
      onSuccess: () => {
        (toast.success('Outlet baru berhasil dibuat'), reset());
      },
      onError: (err) => {
        const message =
          err instanceof AxiosError ? err?.response?.data?.message : undefined;
        toast.error(message ?? 'Outlet baru gagal dibuat');
      },
    });
  };

  return (
    <>
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <a href="/admin/outlets">Daftar Outlet</a>
          </li>
          <li>
            <a>Registrasi Cabang Baru</a>
          </li>
        </ul>
      </div>
      <h1 className="lg:text-[28px] font-bold">Tambah Outlet Baru</h1>
      <p>
        Isi informasi outlet, atur tarif layanan, dan area penjemputan yang
        dapat dijangkau driver.
      </p>
      <div className="flex justify-center">
        <form onSubmit={handleSubmit(onSubmit)} className="w-200">
          <div className="h-fit p-5 bg-white shadow-lg rounded-2xl">
            <div className="flex justify-between">
              <div className="flex gap-2 items-center">
                <LuStore />
                <span className="font-semibold">
                  Informasi Identitas & Kontak Outlet
                </span>
              </div>
              <p className="py-1 px-2 bg-red-600 text-white text-xs rounded-full glass">
                Wajib diisi
              </p>
            </div>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base">
                Nama Outlet<span className="text-red-600">*</span>
              </legend>
              <label className="input border w-full">
                <input
                  type="text"
                  readOnly
                  className="grow"
                  placeholder="Wishy Washy + Kecamatan"
                  {...register('name')}
                />
                <PiSealCheckBold className="text-lg" />
              </label>
              <label className="label">
                Terisi otomatis oleh sistem dengan format nama "Wishy Washy +
                Kecamatan"
              </label>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base">
                Nomor Telepon Outlet
              </legend>
              <label className="input border w-full">
                <input
                  type="text"
                  className="grow"
                  placeholder="Ketik nomor telepon..."
                  {...register('phone')}
                />
                <LuPhoneCall className="text-lg" />
              </label>
              <p className="label">
                Kontak PIC operasional untuk dispatch driver
              </p>
            </fieldset>
          </div>
          <div className="mt-5 h-fit p-5 bg-white shadow-lg rounded-2xl">
            <div className="flex justify-between">
              <div className="flex gap-2 items-center">
                <IoLocationOutline />
                <span className="font-semibold">Lokasi & Alamat Outlet</span>
              </div>
              <p className="py-1 px-2 bg-red-600 text-white text-xs rounded-full glass">
                Wajib diisi
              </p>
            </div>
            <LocationPicker
              latitude={latitude as number | undefined}
              longitude={longitude as number | undefined}
              onChange={(lat, lng) => {
                (setValue('latitude', lat, { shouldValidate: true }),
                  setValue('longitude', lng, { shouldValidate: true }));
              }}
            />
            <span className="label text-xs text-red-600">
              {errors?.latitude?.message}
            </span>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base">
                Alamat Lengkap Outlet<span className="text-red-600">*</span>
              </legend>
              <textarea
                className="textarea h-24 w-full border"
                placeholder="ketik alamat lengkap..."
                {...register('addressLine')}
              ></textarea>
              <p className="label text-red-600">
                {errors?.addressLine?.message}
              </p>
            </fieldset>
            <div className="grid grid-cols-2 gap-3">
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-base">
                  Provinsi<span className="text-red-600">*</span>
                </legend>
                <select className="select border" {...register('province')}>
                  <option value={''} disabled={true}>
                    Pilih provinsi
                  </option>
                  {sortedProvinces.map((p, i) => (
                    <option value={p} key={i}>
                      {capitalize(p)}
                    </option>
                  ))}
                </select>
                <span className="label text-red-600">
                  {errors?.province?.message}
                </span>
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-base">
                  Kota<span className="text-red-600">*</span>
                </legend>
                <select className="select border" {...register('city')}>
                  <option value={''} disabled={true}>
                    Pilih kota
                  </option>
                  {sortedCities.map((c, i) => (
                    <option value={c} key={i}>
                      {capitalize(c)}
                    </option>
                  ))}
                </select>
                <span className="label text-red-600">
                  {errors?.city?.message}
                </span>
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-base">
                  Kecamatan<span className="text-red-600">*</span>
                </legend>
                <select
                  className="select border"
                  {...register('district', {
                    onChange: (e) =>
                      setValue(
                        'name',
                        `Wishy Washy ${capitalize(e.target.value)}`,
                        { shouldValidate: true },
                      ),
                  })}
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
                <span className="label text-red-600">
                  {errors?.district?.message}
                </span>
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend text-base">Kode Pos</legend>
                <input
                  type="text"
                  className="input border"
                  placeholder="Ketik kode pos"
                  {...register('postalCode')}
                />
                <span className="label">Opsional</span>
                <span className="label text-red-600">
                  {errors?.postalCode?.message}
                </span>
              </fieldset>
            </div>
          </div>
          <div className="mt-5 h-fit p-5 bg-white shadow-lg rounded-2xl">
            <div className="flex justify-between">
              <div className="flex gap-2 items-center">
                <RiTruckLine />
                <span className="font-semibold">
                  Tarif Operasional & Parameter Layanan
                </span>
              </div>
              <p className="py-1 px-2 bg-red-600 text-white text-xs rounded-full glass">
                Wajib diisi
              </p>
            </div>
            <fieldset>
              <legend className="fieldset-legend">
                Radius Layanan Operasional
                <span className="text-red-600">*</span>
              </legend>
              <p className="text-sm">
                Batas jangkauan layanan antar-jemput laundry ditetapkan maksimal
                5 kilometer dari outlet.
              </p>
              <div className="mt-3 flex gap-4 w-full">
                <input
                  type="range"
                  min={1}
                  max="5"
                  className="range"
                  step="1"
                  {...register('serviceRadiusKm')}
                />
                <h2>
                  Radius:{' '}
                  <span className="font-semibold">
                    {String(radius)} Kilometer
                  </span>
                </h2>
              </div>
              <span className="label text-xs">
                Jarak layanan standar yang ditetapkan adalah 1 kilometer.
              </span>
            </fieldset>
            <div className="mt-5 flex justify-between">
              <fieldset className="w-full max-w-xs">
                <legend className="fieldset-legend">Tarif Dasar Kiloan</legend>
                <div className="grid grid-cols-[20%_50%]">
                  <h4 className="flex items-center justify-center h-10 bg-base-300 font-semibold rounded-l-lg">
                    Rp
                  </h4>
                  <h4 className="flex items-center justify-center bg-white rounded-r-lg border">
                    8.000 / Kg
                  </h4>
                </div>
                <label className="label text-xs">
                  Tarif dasar cuci regular (cuci, setrika, bungkus){' '}
                </label>
              </fieldset>
              <fieldset className="w-full max-w-xs">
                <legend className="fieldset-legend">Ongkos Kirim Armada</legend>
                <div className="grid grid-cols-[20%_50%]">
                  <h4 className="flex items-center justify-center h-10 bg-base-300 font-semibold rounded-l-lg">
                    Rp
                  </h4>
                  <h4 className="flex items-center justify-center bg-white rounded-r-lg border">
                    10.000 / Km
                  </h4>
                </div>
                <label className="label text-xs">
                  Dihitung otomatis via radius GPS rute antar
                </label>
              </fieldset>
            </div>
            <ConfirmSubmitDialog
              onValidate={() => trigger()}
              isPending={isPending}
            />
          </div>
        </form>
      </div>
    </>
  );
}
