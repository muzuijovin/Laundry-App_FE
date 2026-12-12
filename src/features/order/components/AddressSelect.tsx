import Link from 'next/link';
import type { Address } from '../types/order.types';

type Props = {
  addresses: Address[];
  value: string;
  onChange: (id: string) => void;
  error?: string;
};

export default function AddressSelect({ addresses, value, onChange, error }: Props) {
  if (addresses.length === 0)
    return (
      <div className="alert alert-warning">
        <span>Kamu belum punya alamat.</span>
        <Link href="/addresses" className="btn btn-sm">
          Tambah alamat
        </Link>
      </div>
    );

  return (
    <div className="flex flex-col gap-2">
      {addresses.map((a) => (
        <label
          key={a.id}
          className={`card card-border cursor-pointer p-4 ${
            value === a.id ? 'border-primary bg-primary/5' : ''
          }`}
        >
          <div className="flex items-start gap-3">
            <input
              type="radio"
              className="radio radio-primary mt-1"
              checked={value === a.id}
              onChange={() => onChange(a.id)}
            />
            <div>
              <p className="font-semibold">
                {a.label}
                {a.isPrimary && (
                  <span className="badge badge-primary badge-sm ml-2">Utama</span>
                )}
              </p>
              <p className="text-sm">{a.recipientName}</p>
              <p className="text-sm opacity-70">
                {a.addressLine}, {a.district}, {a.city}, {a.province}
              </p>
            </div>
          </div>
        </label>
      ))}
      {error && <p className="text-error text-sm">{error}</p>}
    </div>
  );
}