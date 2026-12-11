import * as z from 'zod';

const toNumberInput = (v: unknown) => {
  if (typeof v !== 'string') return v;
  const trimmed = v.trim();
  return trimmed === '' ? undefined : trimmed.replace(',', '.');
};

export const processOrderSchema = z.object({
  totalWeightKg: z.preprocess(
    toNumberInput,
    z.coerce
      .number('Total berat harus diisi')
      .positive('Berat total harus lebih dari 0')
      .multipleOf(
        0.01,
        'Total berat hanya boleh berisi 2 angka di belakang koma',
      )
      .max(100.0, 'Maksimal total berat adalah 100 Kg'),
  ),

  items: z
    .array(
      z.object({
        laundryItemId: z.uuid('ID item laundry tidak valid'),
        quantity: z
          .number('Jumlah item harus diisi')
          .int('Jumlah item harus angka seluruhnya')
          .min(1, 'Jumlah item minimal 1'),
      }),
      'Item cucian wajib diisi',
    )
    .min(1, 'Jumlah item harus diisi')
    .refine(
      (arr) => new Set(arr.map((i) => i.laundryItemId)).size === arr.length,
      'Setiap item hanya boleh dipilih satu kali',
    ),
});

export type ProcessOrderInput = z.input<typeof processOrderSchema>;
export type ProcessOrderOutput = z.output<typeof processOrderSchema>;
