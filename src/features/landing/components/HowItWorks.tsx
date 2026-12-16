import { Banknote, Clock, Shirt } from 'lucide-react';

const STEPS = [
  {
    title: '1. Jadwalkan Penjemputan',
    description:
      'Pilih alamat dan jam pickup, driver langsung menuju lokasi Anda.',
    Icon: Clock,
    iconClass: 'bg-primary/10 text-primary',
  },
  {
    title: '2. Cuci, Setrika & Packing',
    description:
      'Outlet menimbang kilo dan menghitung jumlah pakaian secara transparan.',
    Icon: Shirt,
    iconClass: 'bg-secondary/20 text-secondary-content',
  },
  {
    title: '3. Bayar Online & Diantar',
    description:
      'Lunasi tagihan sebelum packing selesai, laundry bersih langsung diantar.',
    Icon: Banknote,
    iconClass: 'bg-success/15 text-success',
  },
];

export default function HowItWorks() {
  return (
    <section className='space-y-3'>
      <h2 className='font-heading text-lg font-bold'>Cara Kerja</h2>
      <ul className='space-y-3'>
        {STEPS.map(({ title, description, Icon, iconClass }) => (
          <li
            key={title}
            className='flex items-start gap-3 rounded-2xl border border-line bg-base-100 p-4 shadow-sm'
          >
            <div className={`rounded-full p-2.5 ${iconClass}`}>
              <Icon size={20} />
            </div>
            <div>
              <p className='font-semibold'>{title}</p>
              <p className='text-sm text-ink-muted'>{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}