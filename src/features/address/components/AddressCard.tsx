'use client';

import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { MapPin, Phone } from 'lucide-react';
import { Address } from '@/api/addresses/getAddresses';
import usePatchAddress from '@/hooks/addresses/usePatchAddress';
import { capitalize } from '@/utils/capitalize';
import AddressFormDialog from './AddressFormDialog';
import DeleteAddressDialog from './DeleteAddressDialog';

type Props = {
  address: Address;
};

export default function AddressCard({ address }: Props) {
  const { mutate, isPending } = usePatchAddress(address.id);

  const setPrimary = () => {
    mutate(
      { isPrimary: true },
      {
        onSuccess: () => toast.success('Alamat utama berhasil diubah'),
        onError: (err) => {
          const message =
            err instanceof AxiosError ? err.response?.data?.message : undefined;
          toast.error(message ?? 'Alamat utama gagal diubah');
        },
      },
    );
  };

  const area = [
    capitalize(address.district),
    capitalize(address.city),
    capitalize(address.province),
    address.postalCode,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <div
      className={`rounded-2xl border bg-base-100 p-5 shadow-sm ${
        address.isPrimary ? 'border-primary' : 'border-line'
      }`}
    >
      <div className='flex items-center gap-2'>
        <p className='font-bold'>{address.label}</p>
        {address.isPrimary && (
          <span className='badge badge-primary badge-sm'>Utama</span>
        )}
      </div>
      <p className='mt-2 font-semibold'>{address.recipientName}</p>
      <p className='flex items-center gap-2 text-sm text-ink-muted'>
        <Phone size={14} />
        {address.phone}
      </p>
      <p className='mt-2 flex gap-2 text-sm'>
        <MapPin size={14} className='mt-0.5 shrink-0' />
        <span>
          {address.addressLine}
          <br />
          {area}
        </span>
      </p>
      <div className='mt-4 flex flex-wrap gap-2'>
        {!address.isPrimary && (
          <button
            type='button'
            className='btn btn-outline btn-primary btn-sm'
            disabled={isPending}
            onClick={setPrimary}
          >
            {isPending ? 'Menyimpan...' : 'Jadikan Utama'}
          </button>
        )}
        <AddressFormDialog address={address} />
        <DeleteAddressDialog address={address} />
      </div>
    </div>
  );
}