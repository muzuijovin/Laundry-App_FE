import { isAxiosError } from "axios";
import Notice from "@/components/shared/Notice";
import { getErrorMessage } from "@/features/attendance/utils/attendance.util";

type MismatchAlertProps = { error: unknown; isDisabled: boolean; onRequestBypass: () => void };

// gagal menyelesaikan order. 422 = jumlah tidak cocok, BE menyebut nama item nya saja (bukan jumlah yang benar)
export default function MismatchAlert({ error, isDisabled, onRequestBypass }: MismatchAlertProps) {
  const isMismatch = isAxiosError(error) && error.response?.status === 422;

  return (
    <Notice tone="error">
      <p className="font-semibold">{getErrorMessage(error)}</p>
      {isMismatch && (
        <>
          <p>The order can&apos;t move on yet. Count these items again, then correct the quantity. If your count is right, ask the outlet admin for a bypass.</p>
          <button type="button" className="btn mt-3 min-h-11 bg-white text-danger-text" disabled={isDisabled} onClick={onRequestBypass}>Request Bypass</button>
        </>
      )}
    </Notice>
  );
}
