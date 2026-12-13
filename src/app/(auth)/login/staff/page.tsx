'use client';

import Image from 'next/image';
import { MdOutlineEmail } from 'react-icons/md';
import { LuKeyRound } from 'react-icons/lu';
import { ROLES } from '@/constants/roles';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth.store';
import { useForm } from 'react-hook-form';
import {
  LoginInput,
  LoginOutput,
  loginSchema,
} from '@/features/auth/validations/loginSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import usePostStaffLogin from '@/hooks/auths/useStaffLogin';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import { useState } from 'react';
import { IoEyeSharp, IoEyeOffSharp } from 'react-icons/io5';

const HOME_BY_ROLE: Record<string, string> = {
  [ROLES.SUPER_ADMIN]: '/admin',
  [ROLES.OUTLET_ADMIN]: '/admin',
  [ROLES.DRIVER]: '/driver',
  [ROLES.WORKER]: '/worker',
};

export default function StaffLoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput, unknown, LoginOutput>({
    resolver: zodResolver(loginSchema),
  });

  const { mutate, isPending } = usePostStaffLogin();

  const onSubmit = (data: LoginOutput) => {
    mutate(data, {
      onSuccess: (res) => {
        const user = res?.data;
        setAuth({
          fullName: user.fullName,
          email: user.email,
          role: user.role,
        });
        toast.success(
          `Welcome ${user.fullName}, you have logged in successfully`,
        );
        router.replace(HOME_BY_ROLE[user.role] ?? '/');
      },
      onError: (err) => {
        const message =
          err instanceof AxiosError ? err.response?.data?.message : undefined;
        toast.error(message ?? 'Logging in failed');
      },
    });
  };

  return (
    <>
      <main className="relative flex min-h-dvh items-center justify-center bg-primary p-5 lg:justify-end">
        <Image
          src="/loginStaff.svg"
          alt=""
          fill
          loading="eager"
          className="hidden object-contain object-left lg:block"
        />
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="relative w-full max-w-md rounded-2xl bg-white p-8 shadow-xl lg:mr-[8%]"
        >
          <p className="flex justify-center text-xl font-semibold">
            Log in to your account
          </p>
          <fieldset className="mt-8 fieldset">
            <div className="flex gap-2 items-center text-sm font-medium">
              <MdOutlineEmail />
              <p>Email</p>
            </div>
            <input
              type="text"
              className="input w-full"
              placeholder="Masukkan email"
              {...register('email')}
            />
            {errors?.email?.message ? (
              <p className="label text-red-500">{errors?.email?.message}</p>
            ) : (
              <p className="label">
                Masukkan email yang terdaftar sebagai staff
              </p>
            )}
          </fieldset>
          <fieldset className="mt-2 fieldset">
            <div className="flex gap-2 items-center text-sm font-medium">
              <LuKeyRound />
              <p>Password</p>
            </div>
            <div className="input w-full">
              <input
                type={showPassword ? 'text' : 'password'}
                className="grow"
                placeholder="Masukkan password"
                {...register('password')}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? 'Sembunyikan password' : 'Tampilkan password'
                }
                className="cursor-pointer text-lg text-neutral"
              >
                {showPassword ? <IoEyeOffSharp /> : <IoEyeSharp />}
              </button>
            </div>
            <p className="label text-red-500">{errors?.password?.message}</p>
          </fieldset>
          <button disabled={isPending} className="mt-8 btn btn-success w-full">
            {isPending ? 'Logging in...' : 'Log in'}
          </button>
          <a
            href="/login/staff"
            className="mt-5 flex justify-center text-xs hover:underline text-primary-800"
          >
            Lupa password?
          </a>
        </form>
      </main>
    </>
  );
}
