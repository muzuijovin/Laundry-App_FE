const provinces: string[] = ['DKI JAKARTA', 'JAWA BARAT', 'BANTEN'];

export const sortedProvinces = provinces.sort((a, b) =>
  a.localeCompare(b, 'id'),
);
