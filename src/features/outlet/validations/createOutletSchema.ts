import { sortedCities } from '@/constants/cities';
import { sortedDistricts } from '@/constants/districts';
import { sortedProvinces } from '@/constants/provinces';
import * as z from 'zod';

const emptyToUndefined = (v: unknown) =>
  typeof v === 'string' && v.trim() === '' ? undefined : v;

export const createOutletSchema = z.object({
  name: z
    .string()
    .trim()
    .min(5, 'Minimal input adalah 5 karakter')
    .max(100, 'Maksimal input adalah 100 karakter'),

  phone: z.preprocess(
    emptyToUndefined,
    z
      .string()
      .trim()
      .min(10, 'Minimal input adalah 10 karakter')
      .max(20, 'Maksimal input adalah 20 karakter')
      .optional(),
  ),

  addressLine: z
    .string('Alamat outlet harus diisi')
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

  serviceRadiusKm: z.preprocess(
    emptyToUndefined,
    z.coerce
      .number('Radius layanan harus berupa angka')
      .positive('Radius layanan harus lebih dari 0')
      .max(5, 'Radius layanan maksimal 5 km')
      .optional(),
  ),

  pricePerKg: z.preprocess(
    emptyToUndefined,
    z.coerce
      .number('Harga per kg harus berupa angka')
      .int('Harga per kg harus bilangan bulat')
      .min(0, 'Harga per kg tidak boleh negatif')
      .max(2147483647, 'Harga per kg terlalu besar'),
  ),

  deliveryFeePerKm: z.preprocess(
    emptyToUndefined,
    z.coerce
      .number('Biaya antar per km harus berupa angka')
      .int('Biaya antar per km harus bilangan bulat')
      .min(0, 'Biaya antar per km tidak boleh negatif')
      .max(2147483647, 'Biaya antar per km terlalu besar')
      .optional(),
  ),

  isActive: z.boolean('isActive harus berupa boolean').optional(),
});

export type CreateOutletInput = z.input<typeof createOutletSchema>;
export type CreateOutletOutput = z.output<typeof createOutletSchema>;
