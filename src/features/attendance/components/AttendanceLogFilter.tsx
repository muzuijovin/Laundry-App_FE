"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  attendanceLogFilterSchema,
  type AttendanceLogFilterValues,
} from "../schemas/attendance-log-filter.schema";

type AttendanceLogFilterProps = {
  defaultValues: AttendanceLogFilterValues;
  onApply: (values: AttendanceLogFilterValues) => void;
};

const EMPTY_FILTER: AttendanceLogFilterValues = {
  startDate: "",
  endDate: "",
  order: "desc",
};

// filter rentang tanggal & urutan; baru dikirim ke BE setelah lolos validasi
export default function AttendanceLogFilter({
  defaultValues,
  onApply,
}: AttendanceLogFilterProps) {
  const { register, handleSubmit, reset, formState } =
    useForm<AttendanceLogFilterValues>({
      resolver: zodResolver(attendanceLogFilterSchema),
      defaultValues,
    });
  const endDateError = formState.errors.endDate?.message;

  const handleReset = () => {
    reset(EMPTY_FILTER);
    onApply(EMPTY_FILTER);
  };

  return (
    <form
      onSubmit={handleSubmit(onApply)}
      className="grid grid-cols-2 gap-3 rounded-box border border-line bg-white p-4 shadow-sm md:grid-cols-[1fr_1fr_1fr_auto] md:items-end"
    >
      <label className="flex min-w-0 flex-col gap-1 text-sm text-ink-muted">
        From
        <input
          type="date"
          className="input w-full md:input-sm"
          {...register("startDate")}
        />
      </label>
      <label className="flex min-w-0 flex-col gap-1 text-sm text-ink-muted">
        To
        <input
          type="date"
          className="input w-full md:input-sm"
          aria-invalid={!!endDateError}
          aria-describedby="end-date-error"
          {...register("endDate")}
        />
      </label>
      <label className="col-span-2 flex flex-col gap-1 text-sm text-ink-muted md:col-span-1">
        Sort
        <select className="select w-full md:select-sm" {...register("order")}>
          <option value="desc">Newest first</option>
          <option value="asc">Oldest first</option>
        </select>
      </label>
      <div className="col-span-2 flex gap-2 md:col-span-1">
        <button type="submit" className="btn btn-primary flex-1 md:btn-sm md:flex-none">
          Apply
        </button>
        <button
          type="button"
          className="btn btn-ghost flex-1 md:btn-sm md:flex-none"
          onClick={handleReset}
        >
          Reset
        </button>
      </div>
      {endDateError && (
        <p
          id="end-date-error"
          role="alert"
          className="col-span-2 text-sm text-danger-text md:col-span-4"
        >
          {endDateError}
        </p>
      )}
    </form>
  );
}
