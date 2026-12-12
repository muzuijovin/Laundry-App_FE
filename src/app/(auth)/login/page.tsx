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
import useLogin from '@/hooks/auths/useLogin';
import { ROLES } from '@/constants/roles';

// Halaman tujuan setelah login, sesuai role user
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
        // BE mengirim fullName, store memakai username
        setAuth({
          fullName: user.fullName,
          email: user.email,
          role: user.role,
        });
        toast.success(
          `Welcome ${user.fullName}, you have logged in successfully`,
        );
        // replace supaya tombol back tidak kembali ke halaman login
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
    <form
      onSubmit={handleSubmit(onSubmit)}
      className='mx-auto mt-24 flex max-w-sm flex-col gap-3'
    >
      <input
        {...register('email')}
        placeholder='Email'
        className='input input-bordered'
      />
      {errors.email && (
        <p className='text-sm text-error'>{errors.email.message}</p>
      )}

      <input
        {...register('password')}
        type='password'
        placeholder='Password'
        className='input input-bordered'
      />
      {errors.password && (
        <p className='text-sm text-error'>{errors.password.message}</p>
      )}

      <button disabled={isPending} className='btn btn-primary'>
        {isPending ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}
