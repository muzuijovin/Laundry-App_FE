'use client';

import { CgProfile } from 'react-icons/cg';
import { MdWork } from 'react-icons/md';
import { useGetOutlets } from '@/hooks/outlets/useGetOutlets';
import { capitalize } from '@/utils/capitalize';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import useGetOutletShifts from '@/hooks/shifts/useGetOutletShifts';
import { employeeRoles } from '@/constants/employeeRoles';
import { UTC } from '@/utils/localTime';
import {
  EmployeeRegisterInput,
  EmployeeRegisterOutput,
  employeeRegisterSchema,
} from '@/features/admin/validations/employeeRegisterSchema';
import usePostEmployee from '@/hooks/employees/usePostEmployee';
import { AxiosError } from 'axios';
import withAuthGuard from '@/hoc/withAuthGuard';
import { ROLES } from '@/constants/roles';

function EmployeeRegisterPage() {
  const stations = process.env.NEXT_PUBLIC_STATIONS?.split(',') ?? [];

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<EmployeeRegisterInput, unknown, EmployeeRegisterOutput>({
    resolver: zodResolver(employeeRegisterSchema),
    defaultValues: { role: '', station: '', outletId: '', shiftId: '' },
  });

  const role = watch('role');
  const outletId = watch('outletId');

  const { data: outlet = [] } = useGetOutlets();
  const { data: shift = [] } = useGetOutletShifts(outletId);
  const { mutate, isPending } = usePostEmployee();

  const onSubmit = (data: EmployeeRegisterOutput) => {
    mutate(data, {
      onSuccess: () => {
        toast.success('Staf baru berhasil didaftarkan');
        reset();
      },
      onError: (err) => {
        const message =
          err instanceof AxiosError ? err.response?.data.message : undefined;
        toast.error(message ?? 'Staf baru gagal didaftarkan');
      },
    });
  };

  return (
    <>
      <div className="breadcrumbs text-sm">
        <ul>
          <li>
            <a href="/admin/users">Staf</a>
          </li>
          <li>
            <span>Daftarkan Staf Baru</span>
          </li>
        </ul>
      </div>
      <h1 className="lg:text-[28px] font-bold">Daftarkan Staf Baru</h1>
      <p>
        Daftarkan akun staf baru untuk outlet atau operasional lapangan Wishy
        Washy.
      </p>
      <div className="w-full mt-7 flex justify-center">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-200 h-fit p-5 bg-white shadow-xl rounded-2xl"
        >
          <div className="flex justify-between">
            <div className="flex gap-2 items-center">
              <CgProfile />
              <span className="font-semibold">Informasi Pribadi & Kontak</span>
            </div>
            <p className="py-1 px-2 bg-red-600 text-white text-xs rounded-full glass">
              Wajib diisi
            </p>
          </div>
          <div className="my-3 w-full flex justify-center avatar">
            <div className="mask mask-squircle w-40">
              <img
                alt="Tailwind-CSS-Avatar-component"
                src="https://img.daisyui.com/images/profile/demo/distracted1@192.webp"
              />
            </div>
          </div>
          <div>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="file-input"
              {...register('avatarUrl')}
            />
          </div>
          <label className="label text-red-600">
            {errors?.avatarUrl?.message}
          </label>
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-base">
              Nama Lengkap<span className="text-red-600">*</span>
            </legend>
            <input
              type="text"
              className="input input-neutral w-full border"
              placeholder="Ketik nama lengkap..."
              {...register('fullName')}
            />
            <label className="label text-red-600">
              {errors?.fullName?.message}
            </label>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-base">
              Email<span className="text-red-600">*</span>
            </legend>
            <input
              type="text"
              className="input input-neutral w-full border"
              placeholder="Ketik email..."
              {...register('email')}
            />
            <label className="label text-red-600">
              {errors?.email?.message}
            </label>
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-base">
              Nomor Handphone aktif
            </legend>
            <input
              type="text"
              className="input input-neutral w-full border"
              placeholder="Ketik nomor handphone..."
              {...register('phone')}
            />
            <label className="label text-red-600">
              {errors?.phone?.message}
            </label>
          </fieldset>
          <div className="mt-5 flex gap-2 items-center">
            <MdWork />
            <span className="font-semibold">Peran & Penugasan Operasional</span>
          </div>
          <div className="mt-3 lg:flex justify-between">
            {employeeRoles.map(({ value, label, description, icon: Icon }) => (
              <div
                key={value}
                className="w-50 h-fit p-4 bg-accent-soft rounded-2xl hover:bg-blue-200 cursor-pointer"
              >
                <div className="flex gap-2 items-center">
                  <Icon />
                  <h2 className="font-semibold">{label}</h2>
                </div>
                <p className="h-15 text-sm">{description}</p>
                <input
                  type="checkbox"
                  checked={role === value}
                  onChange={(e) => {
                    setValue('role', e.target.checked ? value : '', {
                      shouldValidate: true,
                    });
                    setValue('station', '');
                  }}
                  value={value}
                  className="mt-5 block ml-auto checkbox checkbox-primary border rounded-lg bg-yellow-400"
                />
              </div>
            ))}
          </div>
          <label className="label text-red-600 text-xs">
            {errors?.role?.message}
          </label>
          <div className="grid grid-cols-2">
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base">
                Penempatan<span className="text-red-600">*</span>
              </legend>
              <select
                className="select border"
                {...register('outletId', {
                  onChange: () => setValue('shiftId', ''),
                })}
              >
                <option value={''} disabled>
                  Pilih outlet
                </option>
                {outlet.map((o: any) => (
                  <option key={o.id} value={o.id}>
                    {o.name}
                  </option>
                ))}
              </select>
              <label className="label text-red-600">
                {errors?.outletId?.message}
              </label>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base">Station</legend>
              <select
                disabled={role !== 'WORKER'}
                className="select border"
                {...register('station')}
              >
                <option value={''} disabled>
                  Pilih station
                </option>
                {stations.map((s) => (
                  <option value={s} key={s}>
                    {capitalize(s)}
                  </option>
                ))}
              </select>
              <span className="label">Khusus untuk role 'Worker'</span>
              <label className="label text-red-600">
                {errors?.station?.message}
              </label>
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-base">
                Shift Kerja<span className="text-red-600">*</span>
              </legend>
              <select
                {...register('shiftId')}
                disabled={!outletId}
                className="select border"
              >
                <option value={''} disabled>
                  Pilih shift
                </option>
                {shift.map((s: any) => (
                  <option value={s.id} key={s.id}>
                    {`${s.name} • ${UTC.format(new Date(s.startTime))} - ${UTC.format(new Date(s.endTime))}`}
                  </option>
                ))}
              </select>
              <label className="label text-red-600">
                {errors?.shiftId?.message}
              </label>
            </fieldset>
          </div>
          <div className="mt-3 flex justify-end">
            <button disabled={isPending} className="btn btn-success">
              {isPending ? 'Mendaftarkan...' : 'Daftarkan'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default withAuthGuard(EmployeeRegisterPage, [ROLES.SUPER_ADMIN]);
