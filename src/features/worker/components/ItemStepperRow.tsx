import type { UseFormRegisterReturn } from "react-hook-form";
import { MdAdd, MdRemove } from "react-icons/md";
import { getLaundryItemMeta } from "../utils/laundry-item.util";

type ItemStepperRowProps = {
  name: string;
  value: string;
  field: UseFormRegisterReturn;
  error?: string;
  isDisabled: boolean;
  onStep: (value: string) => void;
};

const stepClass = "btn h-11 w-11 bg-accent-soft p-0 text-accent-text";

// satu jenis item: ikon & kategori, lalu ketik jumlahnya atau pakai tombol - dan +
export default function ItemStepperRow({ name, value, field, error, isDisabled, onStep }: ItemStepperRowProps) {
  const count = Number(value) || 0;
  const errorId = `${field.name}-error`;
  const { Icon, category } = getLaundryItemMeta(name);

  return (
    <li className="rounded-box border border-line bg-white p-3 shadow-sm">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-box bg-accent-soft text-accent-text">
          <Icon className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="wrap-break-word font-semibold text-ink">{name}</p>
          {category && <p className="text-xs text-ink-muted">{category}</p>}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button type="button" aria-label={`Decrease ${name}`} className={stepClass} disabled={isDisabled} onClick={() => onStep(String(Math.max(count - 1, 0)))}>
            <MdRemove aria-hidden="true" className="h-5 w-5" />
          </button>
          <input {...field} type="text" inputMode="numeric" autoComplete="off" placeholder="-" aria-label={`${name} quantity`} aria-invalid={!!error} aria-describedby={error ? errorId : undefined} readOnly={isDisabled} className={`input h-11 w-12 border-transparent px-1 text-center font-heading text-lg font-bold ${error ? "input-error" : ""}`} />
          <button type="button" aria-label={`Increase ${name}`} className={stepClass} disabled={isDisabled} onClick={() => onStep(String(Math.min(count + 1, 999)))}>
            <MdAdd aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>
      {error && <p id={errorId} role="alert" className="mt-2 text-sm text-danger-text">{error}</p>}
    </li>
  );
}
