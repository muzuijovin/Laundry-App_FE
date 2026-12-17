'use client';

import { ROLES } from '@/constants/roles';
import { useAuthStore } from '@/stores/auth.store';
import CustomerHeader from './CustomerHeader';
import CustomerNav from './CustomerNav';

// header selalu tampil; menu bawah hanya kalau yang login customer
export default function CustomerShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const isCustomer = useAuthStore((s) => s.role) === ROLES.CUSTOMER;

  return (
    <>
      <CustomerHeader />
      <div className='flex flex-1 flex-col bg-base-200'>{children}</div>
      {isCustomer && <CustomerNav />}
    </>
  );
}