'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import { useAuthStore } from '@/stores/auth.store';
import {
  LoginInput,
  LoginOutput,
  loginSchema,
} from '@/features/auth/validations/loginSchema';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import AuthShell from '@/features/auth/components/AuthShell';
import PasswordInput from '@/features/auth/components/PasswordInput';
import useLogin from '@/hooks/auths/useLogin';
import { ROLES } from '@/constants/roles';

const HOME_BY_ROLE: Record<string, string> = {
  [ROLES.CUSTOMER]: '/',
  [ROLES.SUPER_ADMIN]: '/admin',
  [ROLES.OUTLET_ADMIN]: '/admin',
  [ROLES.WORKER]: '/worker',
  [ROLES.DRIVER]: '/driver',
};

export default function AuthLoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput, unknown, LoginOutput>({
    resolver: zodResolver(loginSchema),
  });

  const { mutate, isPending } = useLogin();

  const onSubmit = (data: LoginOutput) => {
    mutate(data, {
      onSuccess: (res) => {
        const user = res.data;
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
          err instanceof AxiosError ? err.response?.data.message : undefined;
        toast.error(message ?? 'Login failed');
      },
    });
  };

  return (
    <AuthShell
      backHref='/'
      backLabel='Beranda'
      footer={
        <>
          Belum punya akun?{' '}
          <Link href='/register' className='font-semibold text-primary'>
            Daftar sekarang
          </Link>
        </>
      }
    >
      <h1 className='font-heading text-2xl font-bold'>Masuk ke Akun</h1>
      <p className='mt-1 text-sm text-neutral'>
        Kelola pickup laundry, lacak status cucian, dan selesaikan pembayaran
        Anda.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className='mt-5 flex flex-col gap-3'
      >
        <label className='text-sm font-semibold'>Email</label>
        <label className='input input-bordered flex w-full items-center gap-2'>
          <Mail size={18} />
          <input
            {...register('email')}
            placeholder='rina.kartika@gmail.com'
            className='grow'
          />
        </label>
        {errors.email && (
          <p className='text-sm text-error'>{errors.email.message}</p>
        )}

        <div className='flex items-center justify-between'>
          <label className='text-sm font-semibold'>Password</label>
          <Link
            href='/reset-password'
            className='text-xs font-semibold text-primary'
          >
            Lupa password?
          </Link>
        </div>
        <PasswordInput
          registration={register('password')}
          placeholder='Masukkan password'
        />
        {errors.password && (
          <p className='text-sm text-error'>{errors.password.message}</p>
        )}

        <button disabled={isPending} className='btn btn-primary w-full'>
          {isPending ? 'Memproses...' : 'Masuk Sekarang'}
        </button>
      </form>
    </AuthShell>
  );
}
