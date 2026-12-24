import { isAxiosError } from "axios";

// 422 dari BE = jumlah tidak cocok dengan station sebelumnya
export function isMismatchError(error: unknown) {
  return isAxiosError(error) && error.response?.status === 422;
}

// BE cuma menyebut nama item yang beda ("Item quantity does not match: Kaos, Kemeja"), bukan jumlah yang benar.
// nama master item unik, jadi aman dipakai untuk menandai baris di tabel rekonsiliasi
export function getMismatchedItemNames(error: unknown): string[] {
  if (!isMismatchError(error) || !isAxiosError<{ message?: string }>(error)) return [];
  const [, names = ""] = (error.response?.data?.message ?? "").split(": ");
  return names.split(", ").map((name) => name.trim()).filter(Boolean);
}
