'use client';

import { MapPin } from 'lucide-react';
import withAuthGuard from '@/hoc/withAuthGuard';
import { ROLES } from '@/constants/roles';
import LoadError from '@/components/shared/LoadError';
import useGetAddresses from '@/hooks/addresses/useGetAddresses';
import AddressCard from '@/features/address/components/AddressCard';
import AddressFormDialog from '@/features/address/components/AddressFormDialog';

function CustomerAddressesPage() {
  const { data, isPending, isError, error, isFetching, refetch } =
    useGetAddresses();
  const addresses = data ?? [];

  return (
    <main className='mx-auto w-full max-w-6xl px-8 py-8 max-lg:px-6 max-md:px-4'>
      <div className='flex flex-wrap items-end justify-between gap-4'>
        <div>
          <h1 className='text-2xl font-bold'>Alamat Saya</h1>
          <p className='text-ink-muted'>
            Kelola alamat penjemputan dan pengantaran laundry kamu.
          </p>
        </div>
        <AddressFormDialog />
      </div>

      <div className='mt-6'>
        {isPending && (
          <div className='flex justify-center py-10'>
            <span className='loading loading-spinner loading-md text-primary' />
          </div>
        )}

        {isError && (
          <LoadError
            error={error}
            isRetrying={isFetching}
            onRetry={() => refetch()}
          />
        )}

        {!isPending && !isError && addresses.length === 0 && (
          <div className='flex flex-col items-center gap-2 rounded-2xl border border-dashed border-line bg-base-100 py-12 text-center'>
            <MapPin size={32} className='text-ink-muted' />
            <p className='font-semibold'>Belum ada alamat</p>
            <p className='text-sm text-ink-muted'>
              Tambahkan alamat pertama kamu untuk mulai request pickup.
            </p>
          </div>
        )}

        <div className='grid grid-cols-2 gap-4 max-md:grid-cols-1'>
          {addresses.map((a) => (
            <AddressCard key={a.id} address={a} />
          ))}
        </div>
      </div>
    </main>
  );
}

export default withAuthGuard(CustomerAddressesPage, [ROLES.CUSTOMER]);