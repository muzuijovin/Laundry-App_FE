import { format } from 'date-fns';

// nilai untuk <input type="datetime-local">
export const toDateTimeLocal = (d: Date) => format(d, "yyyy-MM-dd'T'HH:mm");

export const jadwalPickup = new Intl.DateTimeFormat('id-ID', {
  timeZone: 'Asia/Jakarta',
  dateStyle: 'full',
  timeStyle: 'short',
});