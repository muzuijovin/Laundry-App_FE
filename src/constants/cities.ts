const cities: string[] = [
  'JAKARTA PUSAT',
  'JAKARTA UTARA',
  'JAKARTA BARAT',
  'JAKARTA SELATAN',
  'JAKARTA TIMUR',
  'BOGOR',
  'DEPOK',
  'BEKASI',
  'TANGERANG',
  'TANGERANG SELATAN',
];

export const sortedCities = cities.sort((a, b) => a.localeCompare(b, 'id'));
