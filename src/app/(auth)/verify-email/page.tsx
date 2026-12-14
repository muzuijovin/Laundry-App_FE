import { Suspense } from 'react';
import AuthShell from '@/features/auth/components/AuthShell';
import VerifyEmailForm from '@/features/auth/components/VerifyEmailForm';
import PageLoader from '@/components/shared/PageLoader';

export default function AuthVerifyEmailPage() {
  return (
    <AuthShell
      backHref='/register'
      backLabel='Kembali'
      footer='Setelah verifikasi berhasil, Anda akan diarahkan untuk login kembali.'
    >
      <Suspense fallback={<PageLoader />}>
        <VerifyEmailForm />
      </Suspense>
    </AuthShell>
  );
}