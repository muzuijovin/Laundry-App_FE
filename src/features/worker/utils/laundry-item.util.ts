import type { IconType } from "react-icons";
import { PiBed, PiCoatHanger, PiDress, PiHoodie, PiPants, PiShirtFolded, PiSock, PiTShirt, PiTowel } from "react-icons/pi";

type LaundryItemMeta = { Icon: IconType; category?: string };

// master item belum punya kolom kategori, jadi ditebak dari kata di nama item.
// urutan penting: yang lebih spesifik ("kaos kaki", "celana dalam") dicek sebelum "kaos" / "celana"
const RULES: { keywords: string[]; meta: LaundryItemMeta }[] = [
  { keywords: ["kaos kaki", "sock", "socks"], meta: { Icon: PiSock, category: "Accessories (pairs)" } },
  { keywords: ["celana dalam", "pakaian dalam", "underwear", "bra"], meta: { Icon: PiCoatHanger, category: "Underwear" } },
  { keywords: ["kaos", "t-shirt", "tshirt", "polo"], meta: { Icon: PiTShirt, category: "Tops · Casual" } },
  { keywords: ["kemeja", "shirt", "blus", "blouse"], meta: { Icon: PiShirtFolded, category: "Tops · Formal" } },
  { keywords: ["jaket", "jacket", "hoodie", "sweater", "blazer", "jas"], meta: { Icon: PiHoodie, category: "Outerwear" } },
  { keywords: ["celana", "pants", "jeans", "rok", "skirt", "shorts"], meta: { Icon: PiPants, category: "Bottoms" } },
  { keywords: ["dress", "gaun", "gamis"], meta: { Icon: PiDress, category: "Dresses" } },
  { keywords: ["sprei", "seprai", "selimut", "bedcover", "bed cover", "sarung bantal"], meta: { Icon: PiBed, category: "Bedding" } },
  { keywords: ["handuk", "towel"], meta: { Icon: PiTowel, category: "Towels" } },
];

// nama yang tidak cocok dengan kata mana pun: ikon gantungan baju tanpa subjudul
const FALLBACK: LaundryItemMeta = { Icon: PiCoatHanger };

// dicocokkan per kata utuh, supaya "jas" tidak kena "jasa" dan "bra" tidak kena "brokat"
const matchesWord = (name: string, keyword: string) => new RegExp(`(^|[^a-z])${keyword}([^a-z]|$)`).test(name);

// ikon & kategori untuk satu jenis pakaian, misal "Celana Panjang" -> ikon celana + "Bottoms"
export function getLaundryItemMeta(name: string): LaundryItemMeta {
  const lower = name.toLowerCase();
  return RULES.find(({ keywords }) => keywords.some((keyword) => matchesWord(lower, keyword)))?.meta ?? FALLBACK;
}
