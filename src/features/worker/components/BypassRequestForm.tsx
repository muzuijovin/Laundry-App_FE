"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef } from "react";
import { type UseFormRegisterReturn, useForm, useWatch } from "react-hook-form";
import Notice from "@/components/shared/Notice";
import { getErrorMessage } from "@/features/attendance/utils/attendance.util";
import { BYPASS_CATEGORIES, bypassRequestSchema, type BypassRequestValues, NOTE_MAX_LENGTH } from "../schemas/bypass-request.schema";
import type { ItemCount, StationProcess } from "../types/worker.types";

const cardClass = "rounded-box border border-line bg-white p-4 shadow-sm";

type CountSummaryProps = { items: StationProcess["order"]["items"]; counts: ItemCount[] };

// cuma hitungan worker sendiri; jumlah yang tercatat tetap tidak ditampilkan
function CountSummary({ items, counts }: CountSummaryProps) {
  return (
    <section aria-label="Your count" className={cardClass}>
      <h3 className="font-semibold text-ink">Your count</h3>
      <dl className="mt-2 flex flex-col gap-2 text-sm">
        {items.map(({ laundryItem }) => (
          <div key={laundryItem.id} className="flex justify-between gap-3">
            <dt className="min-w-0 wrap-break-word text-ink-muted">{laundryItem.name}</dt>
            <dd className="shrink-0 font-semibold tabular-nums text-ink">{counts.find((count) => count.laundryItemId === laundryItem.id)?.quantity} pcs</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function CategoryField({ field, error }: { field: UseFormRegisterReturn; error?: string }) {
  return (
    <fieldset className={cardClass} aria-describedby={error ? "category-error" : undefined}>
      <legend className="sr-only">Reason</legend>
      <p aria-hidden="true" className="font-semibold text-ink">Reason</p>
      <div className="mt-2 flex flex-col gap-2">
        {BYPASS_CATEGORIES.map((category) => (
          <label key={category} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-field bg-surface-muted px-3 text-sm font-medium text-ink has-checked:bg-accent-soft has-checked:text-accent-text">
            <input type="radio" value={category} className="radio radio-primary radio-sm" {...field} />
            {category}
          </label>
        ))}
      </div>
      {error && <p id="category-error" role="alert" className="mt-2 text-sm text-danger-text">{error}</p>}
    </fieldset>
  );
}

function NoteField({ field, error, length }: { field: UseFormRegisterReturn; error?: string; length: number }) {
  return (
    <div className={cardClass}>
      <label htmlFor="bypass-note" className="font-semibold text-ink">Note for outlet admin</label>
      <textarea id="bypass-note" rows={4} placeholder="Example: 1 shirt is missing, already counted twice." aria-invalid={!!error} aria-describedby={error ? "note-error" : undefined} className={`textarea mt-2 w-full text-base ${error ? "textarea-error" : ""}`} {...field} />
      <p className={`mt-1 text-right text-xs ${length > NOTE_MAX_LENGTH ? "text-danger-text" : "text-ink-muted"}`}>{length} / {NOTE_MAX_LENGTH}</p>
      {error && <p id="note-error" role="alert" className="text-sm text-danger-text">{error}</p>}
    </div>
  );
}

type BypassRequestFormProps = CountSummaryProps & {
  isPending: boolean;
  error: unknown;
  onSubmit: (reason: string) => void;
  onCancel: () => void;
};

// alasan bypass ke outlet admin karena jumlah item memang beda (SCRUM-50)
export default function BypassRequestForm({ items, counts, isPending, error, onSubmit, onCancel }: BypassRequestFormProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { register, handleSubmit, control, formState } = useForm<BypassRequestValues>({ resolver: zodResolver(bypassRequestSchema), defaultValues: { note: "" } });
  const note = useWatch({ control, name: "note" });

  // isi halaman berganti, jadi fokus dipindah ke judul langkah ini
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <form onSubmit={handleSubmit(({ category, note }) => onSubmit(`${category}: ${note}`))} noValidate className="flex flex-col gap-4">
      <h2 ref={headingRef} tabIndex={-1} className="text-lg font-bold text-ink outline-none">Request Bypass</h2>
      <CountSummary items={items} counts={counts} />
      <CategoryField field={register("category")} error={formState.errors.category?.message} />
      <NoteField field={register("note")} error={formState.errors.note?.message} length={note.trim().length} />
      {!!error && <Notice tone="error">{getErrorMessage(error)}</Notice>}
      <button type="submit" className="btn btn-primary btn-lg" disabled={isPending}>
        {isPending && <span className="loading loading-spinner loading-sm" />}
        Send Request
      </button>
      <button type="button" className="btn btn-ghost min-h-11" disabled={isPending} onClick={onCancel}>Cancel &amp; Recount</button>
    </form>
  );
}
