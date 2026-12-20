import { isAxiosError } from "axios";
import Notice from "@/components/shared/Notice";
import { getErrorMessage } from "@/features/attendance/utils/attendance.util";

// gagal menyelesaikan order. 422 = jumlah tidak cocok, BE menyebut nama item nya saja (bukan jumlah yang benar)
export default function MismatchAlert({ error }: { error: unknown }) {
  const isMismatch = isAxiosError(error) && error.response?.status === 422;

  return (
    <Notice tone="error">
      <p className="font-semibold">{getErrorMessage(error)}</p>
      {isMismatch && <p>The order can&apos;t move on yet. Count these items again, then correct the quantity.</p>}
    </Notice>
  );
}
