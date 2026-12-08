import * as z from 'zod';

export const createItemSchema = z.object({
  name: z
    .string('Nama item wajib diisi')
    .trim()
    .toUpperCase()
    .min(3, 'Minimal input adalah 3 karakter')
    .max(100, 'Maksimal input adalah 100 karakter')
    .regex(/^[A-Z]+( [A-Z]+)*$/, 'Nama item hanya boleh berisi huruf'),
});

export type CreateItemInput = z.input<typeof createItemSchema>;
export type CreateItemOutput = z.output<typeof createItemSchema>;
