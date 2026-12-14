'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { AxiosError } from 'axios';
import { MailCheck, RotateCw } from 'lucide-react';
import PasswordInput from './PasswordInput';
import {
  VerifyEmailInput,
  VerifyEmailOutput,
  verifyEmailSchema,
} from '@/features/auth/validations/verifyEmailSchema';
import {
  ResendVerificationInput,
  ResendVerificationOutput,
  resendVerificationSchema,
} from '@/features/auth/validations/registerSchema';
import useVerifyEmail from '@/hooks/auths/useVerifyEmail';
import useResendVerification from '@/hooks/auths/useResendVerification';

const getErrorMessage = (err: unknown, fallback: string) =>
  (err instanceof AxiosError ? err.response?.data.message : undefined) ?? fallback;

export default function VerifyEmailForm() {
  const router = useRouter();
  const token = useSearchParams().get('token') ?? '';

  const verifyForm = useForm<VerifyEmailInput, unknown, VerifyEmailOutput>({
    resolver: zodResolver(verifyEmailSchema),
  });
  const resendForm = useForm<ResendVerificationInput, unknown, ResendVerificationOutput>({
    resolver: zodResolver(resendVerificationSchema),
  });

  const verify = useVerifyEmail();
  const resend = useResendVerification();

  const onVerify = (data: VerifyEmailOutput) => {
    verify.mutate(
      { token, password: data.password },
      {
        onSuccess: () => {
          toast.success('Email verified, please login');
          router.replace('/login');
        },
        onError: (err) => toast.error(getErrorMessage(err, 'Verification failed')),
      },
    );
  };

  const onResend = (data: ResendVerificationOutput) => {
    resend.mutate(data, {
      onSuccess: (res) => {
        toast.success(res.message);
        resendForm.reset();
      },
      onError: (err) => toast.error(getErrorMessage(err, 'Failed to resend email')),
    });
  };

  const { errors } = verifyForm.formState;

  return (
    <>
      <div className='flex h-12 w-12 items-center justify-center rounded-full bg-base-200 text-primary'>
        <MailCheck size={22} />
      </div>
      <h1 className='mt-4 font-heading text-2xl font-bold'>Verifikasi & Atur Password</h1>
      <p className='mt-1 text-sm text-neutral'>
        Email Anda siap diverifikasi. Buat kata sandi untuk menyelesaikan pendaftaran.
      </p>

      {!token ? (
        <p className='mt-4 text-sm text-error'>
          Tautan verifikasi tidak valid. Kirim ulang email verifikasi di bawah.
        </p>
      ) : (
        <form
          onSubmit={verifyForm.handleSubmit(onVerify)}
          className='mt-5 flex flex-col gap-3'
        >
          <label className='text-sm font-semibold'>Password Baru</label>
          <PasswordInput
            registration={verifyForm.register('password')}
            placeholder='Minimal 8 karakter'
          />
          {errors.password && (
            <p className='text-sm text-error'>{errors.password.message}</p>
          )}

          <label className='text-sm font-semibold'>Konfirmasi Password</label>
          <PasswordInput
            registration={verifyForm.register('confirmPassword')}
            placeholder='Ulangi password baru'
          />
          {errors.confirmPassword && (
            <p className='text-sm text-error'>{errors.confirmPassword.message}</p>
          )}

          <button disabled={verify.isPending} className='btn btn-primary w-full'>
            {verify.isPending ? 'Menyimpan...' : 'Verifikasi & Simpan Password'}
          </button>
        </form>
      )}

      <div className='mt-5 border-t border-base-300 pt-4'>
        <p className='text-xs text-neutral'>
          Tautan hanya berlaku 1 kali dalam 1 jam. Jika sudah kedaluwarsa, kirim
          ulang verifikasi ke email Anda.
        </p>
        <form
          onSubmit={resendForm.handleSubmit(onResend)}
          className='mt-3 flex flex-col gap-2'
        >
          <input
            {...resendForm.register('email')}
            placeholder='Email terdaftar'
            className='input input-bordered input-sm w-full'
          />
          {resendForm.formState.errors.email && (
            <p className='text-sm text-error'>
              {resendForm.formState.errors.email.message}
            </p>
          )}
          <button
            disabled={resend.isPending}
            className='btn btn-sm w-full bg-base-200 text-primary'
          >
            <RotateCw size={14} />
            Kirim Ulang Email Verifikasi
          </button>
        </form>
      </div>
    </>
  );
}