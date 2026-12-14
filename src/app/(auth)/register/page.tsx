'use client';

import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import { Mail } from 'lucide-react';
import AuthShell from '@/features/auth/components/AuthShell';
import {
  RegisterInput,
  RegisterOutput,
  registerSchema,
} from '@/features/auth/validations/registerSchema';
import useRegister from '@/hooks/auths/useRegister';

export default function AuthRegisterPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterInput, unknown, RegisterOutput>({
    resolver: zodResolver(registerSchema),
  });

  const { mutate, isPending } = useRegister();

  const onSubmit = (data: RegisterOutput) => {
    mutate(data, {
      onSuccess: (res) => {
        // message dari BE sudah membedakan email terkirim / gagal
        toast.success(res.message);
        reset();
      },
      onError: (err) => {
        const message =
          err instanceof AxiosError ? err.response?.data.message : undefined;
        toast.error(message ?? 'Register failed');
      },
    });
  };

  return (
    <AuthShell
      backHref='/'
      backLabel='Beranda'
      footer={
        <>
          Sudah punya akun?{' '}
          <Link href='/login' className='font-semibold text-primary'>
            Masuk di sini
          </Link>
        </>
      }
    >
      <h1 className='font-heading text-2xl font-bold'>Buat Akun Baru</h1>
      <p className='mt-1 text-sm text-neutral'>
        Masukkan email aktif Anda. Tautan verifikasi dan pembuatan kata sandi
        akan dikirim ke email tersebut.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className='mt-5 flex flex-col gap-3'>
        <label className='text-sm font-semibold'>Nama Lengkap</label>
        <input
          {...register('fullName')}
          placeholder='Rina Kartika'
          className='input input-bordered w-full'
        />
        {errors.fullName && (
          <p className='text-sm text-error'>{errors.fullName.message}</p>
        )}

        <label className='text-sm font-semibold'>Alamat Email</label>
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
        <p className='text-xs text-neutral'>
          Password diatur setelah verifikasi email (berlaku 1 jam).
        </p>

        <button disabled={isPending} className='btn btn-primary w-full'>
          {isPending ? 'Mendaftarkan...' : 'Daftar dengan Email'}
        </button>
      </form>
    </AuthShell>
  );
}