import { z } from "zod";

// nilai input berupa teks: kosong = belum dihitung, "0" = sudah dicek dan item nya tidak ada
export const itemRecountSchema = z.object({
  items: z.array(
    z.object({
      laundryItemId: z.string(),
      quantity: z.string().trim().regex(/^\d{1,3}$/, "Enter the quantity (0-999). Use 0 if the item is missing."),
    }),
  ),
});

export type ItemRecountValues = z.infer<typeof itemRecountSchema>;
