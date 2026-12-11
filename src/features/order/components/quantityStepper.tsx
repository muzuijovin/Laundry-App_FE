'use client';

type Props = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
};

export default function QuantityStepper({ value, onChange, min = 0, max = 999 }: Props) {
  const clamp = (n: number) => Math.min(max, Math.max(min, n));

  return (
    <div className="join border border-line rounded-md">
      <button
        type="button"
        className="btn btn-ghost btn-sm join-item"
        onClick={() => onChange(clamp(value - 1))}
        disabled={value <= min}
        aria-label="Kurangi"
      >
        −
      </button>
      <input
        type="text"
        inputMode="numeric"
        className="join-item w-12 text-center font-semibold outline-none"
        value={value}
        onChange={(e) => {
          const n = parseInt(e.target.value.replace(/\D/g, ''), 10);
          onChange(clamp(Number.isNaN(n) ? min : n));
        }}
        aria-label="Jumlah"
      />
      <button
        type="button"
        className="btn btn-ghost btn-sm join-item"
        onClick={() => onChange(clamp(value + 1))}
        disabled={value >= max}
        aria-label="Tambah"
      >
        +
      </button>
    </div>
  );
}