"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef } from "react";
import { type UseFormRegisterReturn, useForm, useWatch } from "react-hook-form";
import type { IconType } from "react-icons";
import { MdCategory, MdMoreHoriz, MdOutlineInventory2, MdOutlineNoteAlt, MdOutlineReportProblem, MdRefresh, MdSend, MdSwapHoriz, MdWarningAmber } from "react-icons/md";
import Notice from "@/components/shared/Notice";
import { getErrorMessage } from "@/features/attendance/utils/attendance.util";
import { BYPASS_CATEGORIES, bypassRequestSchema, type BypassRequestValues, NOTE_MAX_LENGTH } from "../schemas/bypass-request.schema";
import type { ItemCount, StationProcess } from "../types/worker.types";
import BypassReconciliation from "./BypassReconciliation";

const cardClass = "rounded-box border border-line bg-white p-4 shadow-sm";

const CATEGORY_ICONS: Record<(typeof BYPASS_CATEGORIES)[number], IconType> = {
  "Item types mixed up": MdSwapHoriz,
  "Missing items": MdOutlineInventory2,
  "Damaged items": MdOutlineReportProblem,
  "Other reason": MdMoreHoriz,
};

function MismatchBanner() {
  return (
    <div role="alert" className="flex gap-3 rounded-box bg-danger-soft p-4 text-sm text-danger-text">
      <MdWarningAmber aria-hidden="true" className="h-6 w-6 shrink-0" />
      <div>
        <p className="font-bold">Count mismatch (Blind Recount)</p>
        <p>Your physical count differs from the previous station. The outlet admin must approve before this order can continue.</p>
      </div>
    </div>
  );
}

function CategoryField({ field, error }: { field: UseFormRegisterReturn; error?: string }) {
  return (
    <fieldset className={cardClass} aria-describedby={error ? "category-error" : undefined}>
      <legend className="flex items-center gap-2 font-heading text-lg font-bold text-ink">
        <MdCategory aria-hidden="true" className="h-5 w-5 text-primary" /> Bypass Reason <span aria-hidden="true" className="text-danger-text">*</span>
      </legend>
      <div className="mt-3 flex flex-col gap-2">
        {BYPASS_CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICONS[category];
          return (
            <label key={category} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-box bg-surface-muted px-4 text-sm font-medium text-ink transition has-checked:bg-primary has-checked:text-primary-content">
              <input type="radio" value={category} className="radio radio-sm border-current" {...field} />
              <span className="flex-1">{category}</span>
              <Icon aria-hidden="true" className="h-5 w-5 opacity-80" />
            </label>
          );
        })}
      </div>
      {error && <p id="category-error" role="alert" className="mt-2 text-sm text-danger-text">{error}</p>}
    </fieldset>
  );
}

function NoteField({ field, error, length }: { field: UseFormRegisterReturn; error?: string; length: number }) {
  return (
    <div className={cardClass}>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="bypass-note" className="flex items-center gap-2 font-heading text-lg font-bold text-ink">
          <MdOutlineNoteAlt aria-hidden="true" className="h-5 w-5 text-primary" /> Note for Outlet Admin <span aria-hidden="true" className="text-danger-text">*</span>
        </label>
        <span className="text-xs text-ink-muted">Required</span>
      </div>
      <textarea id="bypass-note" rows={4} placeholder="Example: 1 T-shirt is missing, counted twice with a co-worker." aria-invalid={!!error} aria-describedby={error ? "note-error" : undefined} className={`textarea mt-3 w-full bg-surface-muted text-base ${error ? "textarea-error" : ""}`} {...field} />
      <p className={`mt-1 text-right text-xs ${length > NOTE_MAX_LENGTH ? "text-danger-text" : "text-ink-muted"}`}>{length} / {NOTE_MAX_LENGTH} characters</p>
      {error && <p id="note-error" role="alert" className="text-sm text-danger-text">{error}</p>}
    </div>
  );
}

type BypassRequestFormProps = {
  items: StationProcess["order"]["items"];
  counts: ItemCount[];
  mismatchedNames: string[];
  isPending: boolean;
  error: unknown;
  onSubmit: (reason: string) => void;
  onCancel: () => void;
};

// alasan bypass ke outlet admin karena jumlah item memang beda (SCRUM-50)
export default function BypassRequestForm({ items, counts, mismatchedNames, isPending, error, onSubmit, onCancel }: BypassRequestFormProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { register, handleSubmit, control, formState } = useForm<BypassRequestValues>({ resolver: zodResolver(bypassRequestSchema), defaultValues: { note: "" } });
  const note = useWatch({ control, name: "note" });

  // isi halaman berganti, jadi fokus dipindah ke judul langkah ini
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <form onSubmit={handleSubmit(({ category, note }) => onSubmit(`${category}: ${note}`))} noValidate className="flex flex-col gap-4">
      <h2 ref={headingRef} tabIndex={-1} className="font-heading text-xl font-bold text-ink outline-none">Request Bypass</h2>
      <MismatchBanner />
      <BypassReconciliation items={items} counts={counts} mismatchedNames={mismatchedNames} />
      <CategoryField field={register("category")} error={formState.errors.category?.message} />
      <NoteField field={register("note")} error={formState.errors.note?.message} length={note.trim().length} />
      {!!error && <Notice tone="error">{getErrorMessage(error)}</Notice>}
      <button type="submit" className="btn btn-primary btn-lg h-14 text-lg" disabled={isPending}>
        {isPending ? <span className="loading loading-spinner loading-sm" /> : <MdSend aria-hidden="true" className="h-5 w-5" />}
        Send Bypass Request
      </button>
      <button type="button" className="btn min-h-11 border-line bg-white text-ink" disabled={isPending} onClick={onCancel}>
        <MdRefresh aria-hidden="true" className="h-5 w-5" /> Cancel &amp; Recount
      </button>
    </form>
  );
}
