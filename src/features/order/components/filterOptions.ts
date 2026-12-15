export const statusOptions = [
  {
    label: 'Semua Status',
    value: '',
  },
  {
    label: 'Menunggu Pickup',
    value: 'WAITING_FOR_PICKUP',
  },
  {
    label: 'Tiba di Outlet',
    value: 'ARRIVED_AT_OUTLET',
  },
  {
    label: 'Dicuci',
    value: 'WASHING',
  },
  {
    label: 'Disetrika',
    value: 'IRONING',
  },
  {
    label: 'Dikemas',
    value: 'PACKING',
  },
  {
    label: 'Siap Diantar',
    value: 'READY_FOR_DELIVERY',
  },
  {
    label: 'Diantar ke Customer',
    value: 'ON_THE_WAY_TO_CUSTOMER',
  },
  {
    label: 'Menunggu Pembayaran',
    value: 'WAITING_FOR_PAYMENT',
  },
  {
    label: 'Selesai',
    value: 'COMPLETED',
  },
];

export const paymentOptions = [
  {
    label: 'Status Pembayaran',
    value: '',
  },
  {
    label: 'Belum Dibayar',
    value: 'false',
  },
  {
    label: 'Sudah Terbayarkan',
    value: 'true',
  },
];

export const sortOptions = [
  { label: 'Terbaru', sortBy: 'createdAt', order: 'desc' },
  { label: 'Terlama', sortBy: 'createdAt', order: 'asc' },
  { label: 'Biaya Tertinggi', sortBy: 'totalPrice', order: 'desc' },
  { label: 'Biaya Terendah', sortBy: 'totalPrice', order: 'asc' },
];