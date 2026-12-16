import { siteConfig } from '@/config/site.config';

export function isOutletOpen(now: Date) {
  const hour = now.getHours();
  return hour >= siteConfig.openHour && hour < siteConfig.closeHour;
}

// estimasi kasar di FE: 10 menit persiapan driver + 10 menit per km
export function estimatePickupMinutes(distanceKm: number) {
  return Math.round(10 + distanceKm * 10);
}

// 1.4 -> "1,4"
export function formatKm(distanceKm: number) {
  return distanceKm.toLocaleString('id-ID', { maximumFractionDigits: 1 });
}

// 9 -> "09.00"
export function formatHour(hour: number) {
  return `${String(hour).padStart(2, '0')}.00`;
}