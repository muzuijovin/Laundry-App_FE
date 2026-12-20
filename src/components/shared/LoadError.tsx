import { getErrorMessage } from "@/features/attendance/utils/attendance.util";
import Notice from "./Notice";

type LoadErrorProps = { error: unknown; isRetrying: boolean; onRetry: () => void };

// gagal memuat data: kasih pesan dari BE + cara coba lagi
export default function LoadError({ error, isRetrying, onRetry }: LoadErrorProps) {
  return (
    <Notice tone="error">
      <p>{getErrorMessage(error)}</p>
      <button type="button" className="btn mt-2 min-h-11 bg-white text-danger-text" disabled={isRetrying} onClick={onRetry}>Try again</button>
    </Notice>
  );
}
