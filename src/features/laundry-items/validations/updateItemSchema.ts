import * as z from 'zod';

export const updateItemSchema = z.object({
  name: z
    .string('Nama item wajib diisi')
    .trim()
    .toUpperCase()
    .min(3, 'Minimal input adalah 3 karakter')
    .max(100, 'Maksimal input adalah 100 karakter')
    .regex(/^[A-Z]+( [A-Z]+)*$/, 'Nama item hanya boleh berisi huruf'),
  isActive: z.boolean(),
});

export type UpdateItemInput = z.input<typeof updateItemSchema>;
export type UpdateItemOutput = z.output<typeof updateItemSchema>;