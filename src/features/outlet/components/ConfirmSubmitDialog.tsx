import { useRef } from 'react';

type Props = {
  onValidate: () => Promise<boolean>;
  isPending: boolean;
};

export default function ConfirmSubmitDialog({ onValidate, isPending }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = async () => {
    if (await onValidate()) dialogRef.current?.showModal();
  };

  return (
    <div className="mt-5 flex justify-end">
      <button
        type="button"
        className="btn btn-success"
        disabled={isPending}
        onClick={open}
      >
        {isPending ? 'Mendaftarkan...' : 'Daftarkan'}
      </button>
      <dialog ref={dialogRef} className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Daftarkan outlet?</h3>
          <p className="py-4">Pastikan data outlet sudah benar.</p>
          <div className="modal-action">
            <button
              type="button"
              className="btn"
              onClick={() => dialogRef.current?.close()}
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn btn-success"
              onClick={() => setTimeout(() => dialogRef.current?.close())}
            >
              Ya, daftarkan
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
