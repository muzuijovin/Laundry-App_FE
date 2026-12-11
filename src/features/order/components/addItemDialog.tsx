'use client';

import { useRef, useState } from 'react';
import { FaPlus } from 'react-icons/fa';
import { LaundryItem } from '@/api/laundry-items/getLaundryItems';
import { capitalize } from '@/utils/capitalize';

type Props = {
  items: LaundryItem[];
  onAdd: (itemIds: string[]) => void;
};

export default function AddItemDialog({ items, onAdd }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [checked, setChecked] = useState<string[]>([]);

  const toggle = (id: string) =>
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );

  const close = () => {
    setChecked([]);
    dialogRef.current?.close();
  };

  const confirm = () => {
    onAdd(checked);
    close();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        disabled={items.length === 0}
        className="btn btn-sm shrink-0 gap-1 border-0 bg-accent-soft text-accent-text hover:bg-primary-100"
      >
        <FaPlus className="text-xs" />
        Tambah item
      </button>
      <dialog ref={dialogRef} className="modal" onClose={() => setChecked([])}>
        <div className="modal-box">
          <h3 className="font-bold text-lg">Pilih Item Cucian</h3>
          <p className="text-sm text-ink-muted">
            Centang item yang ada di dalam cucian pelanggan.
          </p>
          <div className="mt-4 max-h-80 overflow-y-auto">
            {items.map((item) => (
              <label
                key={item.id}
                className="flex gap-3 items-center py-2 px-1 border-b border-line cursor-pointer"
              >
                <input
                  type="checkbox"
                  className="checkbox checkbox-sm [--border:1px]"
                  checked={checked.includes(item.id)}
                  onChange={() => toggle(item.id)}
                />
                {capitalize(item.name)}
              </label>
            ))}
          </div>
          <div className="modal-action">
            <button type="button" className="btn" onClick={close}>
              Batal
            </button>
            <button
              type="button"
              className="btn btn-success"
              disabled={checked.length === 0}
              onClick={confirm}
            >
              Tambah ({checked.length})
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
