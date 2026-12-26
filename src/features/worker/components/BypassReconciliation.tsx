import { MdCheck, MdOutlineFactCheck } from "react-icons/md";
import type { ItemCount, StationProcess } from "../types/worker.types";

type BypassReconciliationProps = { items: StationProcess["order"]["items"]; counts: ItemCount[]; mismatchedNames: string[] };

// item yang disebut BE ditandai "Mismatch"; jumlah tercatat tetap disembunyikan supaya blind recount tidak bocor
function StatusBadge({ isMismatch }: { isMismatch: boolean }) {
  if (isMismatch) return <span className="whitespace-nowrap rounded-full bg-danger-soft px-2 py-0.5 text-xs font-semibold text-danger-text">Mismatch</span>;
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-success-text">
      <MdCheck aria-hidden="true" className="h-4 w-4" /> Match
    </span>
  );
}

type RowProps = { name: string; quantity: number; isMismatch: boolean };

function ReconciliationRow({ name, quantity, isMismatch }: RowProps) {
  return (
    <tr className={`border-b border-line ${isMismatch ? "bg-danger-soft/40" : ""}`}>
      <th scope="row" className="px-3 py-2.5 text-left font-medium text-ink">{name}</th>
      <td className="px-3 py-2.5 text-center font-bold tabular-nums text-ink">{quantity}</td>
      <td className="px-3 py-2.5 text-right"><StatusBadge isMismatch={isMismatch} /></td>
    </tr>
  );
}

// tabel hitungan fisik worker per item + status cocok / tidak dari BE
export default function BypassReconciliation({ items, counts, mismatchedNames }: BypassReconciliationProps) {
  const quantityOf = (id: string) => counts.find((count) => count.laundryItemId === id)?.quantity ?? 0;
  const total = counts.reduce((sum, { quantity }) => sum + quantity, 0);

  return (
    <section aria-labelledby="reconciliation-title" className="flex flex-col gap-3 rounded-box border border-line bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <h3 id="reconciliation-title" className="flex items-center gap-2 font-heading text-lg font-bold text-ink">
          <MdOutlineFactCheck aria-hidden="true" className="h-5 w-5 text-primary" /> Item Reconciliation
        </h3>
        <span className="rounded-full bg-surface-muted px-2.5 py-1 text-xs font-semibold text-ink-muted">Total: {total} pcs</span>
      </div>
      <p className="text-sm text-ink-muted">Check the flagged items before sending the bypass request.</p>
      <table className="w-full overflow-hidden rounded-box text-sm">
        <thead className="bg-accent-soft text-left text-xs uppercase tracking-wide text-accent-text">
          <tr><th scope="col" className="px-3 py-2">Item</th><th scope="col" className="px-3 py-2 text-center">Your count</th><th scope="col" className="px-3 py-2 text-right">Status</th></tr>
        </thead>
        <tbody>
          {items.map(({ laundryItem }) => (
            <ReconciliationRow key={laundryItem.id} name={laundryItem.name} quantity={quantityOf(laundryItem.id)} isMismatch={mismatchedNames.includes(laundryItem.name)} />
          ))}
        </tbody>
      </table>
    </section>
  );
}
