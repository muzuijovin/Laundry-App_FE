import { z } from "zod";

export const BYPASS_CATEGORIES = ["Item types mixed up", "Missing items", "Damaged items", "Other reason"] as const;

export const NOTE_MAX_LENGTH = 250;

// kategori + catatan digabung jadi satu `reason` di BE (maksimal 500 karakter)
export const bypassRequestSchema = z.object({
  category: z.enum(BYPASS_CATEGORIES, "Choose a reason"),
  note: z.string().trim().min(1, "Write a note for the outlet admin").max(NOTE_MAX_LENGTH, `Note is ${NOTE_MAX_LENGTH} characters at most`),
});

export type BypassRequestValues = z.infer<typeof bypassRequestSchema>;
