import * as z from 'zod';

const MAX_AHEAD_MS = 2 * 24 * 60 * 60 * 1000; // sama dengan BE: maksimal 2 hari

export const requestPickupSchema = z.object({
  addressId: z.uuid('Pilih alamat pickup'),
  scheduledPickupAt: z
    .string('Jadwal pickup wajib diisi')
    .min(1, 'Jadwal pickup wajib diisi')
    .refine((v) => !Number.isNaN(new Date(v).getTime()), {
      error: 'Format jadwal tidak valid',
      abort: true,
    })
    .refine((v) => new Date(v).getTime() > Date.now(), {
      error: 'Jadwal harus setelah waktu sekarang',
      abort: true,
    })
    .refine((v) => new Date(v).getTime() <= Date.now() + MAX_AHEAD_MS, {
      error: 'Jadwal pickup maksimal 2 hari ke depan',
    })
    // "2026-12-12T09:00" -> ISO ber-offset, sesuai z.iso.datetime({ offset: true }) di BE
    .transform((v) => new Date(v).toISOString()),
});

export type RequestPickupInput = z.input<typeof requestPickupSchema>;
export type RequestPickupOutput = z.output<typeof requestPickupSchema>;