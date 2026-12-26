import { sortedCities } from '@/constants/cities';
import { sortedDistricts } from '@/constants/districts';
import { sortedProvinces } from '@/constants/provinces';
import * as z from 'zod';

const emptyToUndefined = (v: unknown) =>
  typeof v === 'string' && v.trim() === '' ? undefined : v;

export const addressSchema = z.object({
  label: z
    .string('Label alamat wajib diisi')
    .trim()
    .min(3, 'Minimal input adalah 3 karakter')
    .max(50, 'Maksimal input adalah 50 karakter'),

  recipientName: z
    .string('Nama penerima wajib diisi')
    .trim()
    .min(3, 'Minimal input adalah 3 karakter')
    .max(100, 'Maksimal input adalah 100 karakter'),

  phone: z
    .string('Nomor telepon wajib diisi')
    .trim()
    .regex(/^[0-9]+$/, 'Nomor telepon hanya boleh berisi angka')
    .min(10, 'Minimal input adalah 10 karakter')
    .max(20, 'Maksimal input adalah 20 karakter'),

  addressLine: z
    .string('Alamat lengkap wajib diisi')
    .trim()
    .min(5, 'Isilah alamat dengan benar')
    .max(150, 'Maksimal input adalah 150 karakter'),

  province: z
    .string('Provinsi harus dipilih')
    .trim()
    .toUpperCase()
    .pipe(z.enum(sortedProvinces, 'Provinsi harus dipilih')),

  city: z
    .string('Kota harus dipilih')
    .trim()
    .toUpperCase()
    .pipe(z.enum(sortedCities, 'Kota harus dipilih')),

  district: z
    .string('Kecamatan harus dipilih')
    .trim()
    .toUpperCase()
    .pipe(z.enum(sortedDistricts, 'Kecamatan harus dipilih')),

  postalCode: z.preprocess(
    emptyToUndefined,
    z
      .string()
      .trim()
      .regex(/^\d{5}$/, 'Kode pos harus 5 digit angka')
      .optional(),
  ),

  latitude: z.preprocess(
    emptyToUndefined,
    z.coerce
      .number('Pilih lokasi pada peta')
      .min(-90, 'Latitude minimal -90')
      .max(90, 'Latitude maksimal 90'),
  ),

  longitude: z.preprocess(
    emptyToUndefined,
    z.coerce
      .number('Pilih lokasi pada peta')
      .min(-180, 'Longitude minimal -180')
      .max(180, 'Longitude maksimal 180'),
  ),

  isPrimary: z.boolean(),
});

export type AddressInput = z.input<typeof addressSchema>;
export type AddressOutput = z.output<typeof addressSchema>;