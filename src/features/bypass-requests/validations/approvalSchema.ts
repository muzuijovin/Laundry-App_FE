import * as z from 'zod';

export const bypassHandleSchema = z.object({
  adminNote: z
    .string('Catatan admin wajib diisi')
    .trim()
    .min(1, 'Catatan admin wajib diisi')
    .max(600, 'Maximum input is 600 characters'),
});

export type BypassHandleInput = z.input<typeof bypassHandleSchema>;
export type BypassHandleOutput = z.output<typeof bypassHandleSchema>;
