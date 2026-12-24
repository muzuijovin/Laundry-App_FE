"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { MdArrowForward, MdInventory2 } from "react-icons/md";
import { itemRecountSchema, type ItemRecountValues } from "../schemas/item-recount.schema";
import type { ItemCount, StationProcess } from "../types/worker.types";
import ItemStepperRow from "./ItemStepperRow";
import MismatchAlert from "./MismatchAlert";

type ItemRecountFormProps = {
  items: StationProcess["order"]["items"];
  isPending: boolean;
  error: unknown;
  onSubmit: (items: ItemCount[]) => void;
  onRequestBypass: (items: ItemCount[]) => void;
};

const toCounts = ({ items }: ItemRecountValues): ItemCount[] => items.map(({ laundryItemId, quantity }) => ({ laundryItemId, quantity: Number(quantity) }));

const getTotal = (items: ItemRecountValues["items"]) => items.reduce((total, { quantity }) => total + (Number(quantity) || 0), 0);

// input ulang jumlah item; isian tetap ada kalau BE menolak, jadi worker tinggal memperbaiki
export default function ItemRecountForm({ items, isPending, error, onSubmit, onRequestBypass }: ItemRecountFormProps) {
  const { register, handleSubmit, setValue, control, formState } = useForm<ItemRecountValues>({
    resolver: zodResolver(itemRecountSchema),
    defaultValues: { items: items.map(({ laundryItem }) => ({ laundryItemId: laundryItem.id, quantity: "" })) },
  });
  const counts = useWatch({ control, name: "items" });
  const total = getTotal(counts);
  const { errors, isSubmitted } = formState;

  return (
    <form onSubmit={handleSubmit((values) => onSubmit(toCounts(values)))} noValidate className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-ink">
          <MdInventory2 aria-hidden="true" className="h-5 w-5 text-primary" /> Item List
        </h2>
        <p aria-live="polite" className="rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-content">Counted: {total} pcs</p>
      </div>
      <ul className="flex flex-col gap-3">
        {items.map(({ laundryItem }, index) => (
          <ItemStepperRow key={laundryItem.id} name={laundryItem.name} value={counts[index].quantity} field={register(`items.${index}.quantity`)} error={errors.items?.[index]?.quantity?.message} isDisabled={isPending} onStep={(value) => setValue(`items.${index}.quantity`, value, { shouldValidate: isSubmitted })} />
        ))}
      </ul>
      {!!error && <MismatchAlert error={error} isDisabled={isPending} onRequestBypass={handleSubmit((values) => onRequestBypass(toCounts(values)))} />}
      <button type="submit" className="btn btn-primary btn-lg" disabled={isPending}>
        {isPending && <span className="loading loading-spinner loading-sm" />}
        Check &amp; Finish ({total} {total === 1 ? "item" : "items"})
        {!isPending && <MdArrowForward aria-hidden="true" className="h-5 w-5" />}
      </button>
    </form>
  );
}
