import { addDays, addHours, setHours, setMinutes } from 'date-fns';
import { toDateTimeLocal } from '@/utils/localDateTime';

type Props = {
  value: string;
  onChange: (v: string) => void;
  error?: string;
};

export default function PickupScheduleField({ value, onChange, error }: Props) {
  const now = new Date();
  const tomorrow = addDays(now, 1);

  const chips = [
    { label: '2 jam lagi', date: addHours(now, 2) },
    { label: 'Besok pagi (09:00)', date: setMinutes(setHours(tomorrow, 9), 0) },
    { label: 'Besok sore (16:00)', date: setMinutes(setHours(tomorrow, 16), 0) },
  ];

  return (
    <div className="flex flex-col gap-2">
      <input
        type="datetime-local"
        className={`input input-bordered w-full ${error ? 'input-error' : ''}`}
        value={value}
        min={toDateTimeLocal(now)}
        max={toDateTimeLocal(addDays(now, 2))}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="flex flex-wrap gap-2">
        {chips.map((c) => (
          <button
            key={c.label}
            type="button"
            className="btn btn-xs btn-outline"
            onClick={() => onChange(toDateTimeLocal(c.date))}
          >
            {c.label}
          </button>
        ))}
      </div>
      <p className="text-xs opacity-70">
        Pickup bisa dijadwalkan maksimal 2 hari ke depan.
      </p>
      {error && <p className="text-error text-sm">{error}</p>}
    </div>
  );
}