import useDeleteUser from '@/hooks/users/useDeleteUser';
import { AxiosError } from 'axios';
import { useRef } from 'react';
import { toast } from 'react-toastify';

type Props = {
  userId: string;
  fullName: string;
};

export default function DeleteUserDialog({ userId, fullName }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { mutate, isPending } = useDeleteUser(userId);

  const handleDelete = () => {
    mutate(undefined, {
      onSuccess: () => {
        dialogRef.current?.close();
        toast.success('User berhasil dihapus');
      },
      onError: (err) => {
        const message =
          err instanceof AxiosError ? err.response?.data?.message : undefined;
        toast.error(message ?? 'User gagal dihapus');
      },
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="bg-red-500 text-white px-2 py-1 rounded-sm glass cursor-pointer"
      >
        Hapus
      </button>
      <dialog ref={dialogRef} className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Hapus user?</h3>
          <p className="py-4 text-sm">
            Akun <span className="font-semibold">{fullName}</span> akan dihapus.
          </p>
          <div className="modal-action">
            <button
              type="button"
              className="btn"
              onClick={() => dialogRef.current?.close()}
            >
              Batal
            </button>
            <button
              type="button"
              className="btn btn-error"
              disabled={isPending}
              onClick={handleDelete}
            >
              {isPending ? 'Menghapus...' : 'Ya, hapus'}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}