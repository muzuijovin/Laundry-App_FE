export const sortOptions = [
  {
    label: 'Terbaru',
    value: 'createdAt:desc',
  },
  {
    label: 'Terlama',
    value: 'createdAt:asc',
  },
  {
    label: 'Nama (A - Z)',
    value: 'fullName:asc',
  },
  {
    label: 'Nama (Z - A)',
    value: 'fullName:desc',
  },
  {
    label: 'Email (A - Z)',
    value: 'email:asc',
  },
  {
    label: 'Email (Z - A)',
    value: 'email:desc',
  },
];

export const roleOptions = [
  {
    label: 'Semua',
    value: undefined,
  },
  {
    label: 'Customer',
    value: 'CUSTOMER',
  },
  {
    label: 'Outlet Admin',
    value: 'OUTLET_ADMIN',
  },
  {
    label: 'Worker',
    value: 'WORKER',
  },
  {
    label: 'Driver',
    value: 'DRIVER',
  },
];

export const stationOptions = [
  {
    label: 'Semua station',
    value: '',
  },
  {
    label: 'Washing',
    value: 'WASHING',
  },
  {
    label: 'Ironing',
    value: 'IRONING',
  },
  {
    label: 'Packing',
    value: 'PACKING',
  },
];
