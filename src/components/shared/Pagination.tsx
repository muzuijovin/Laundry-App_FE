type PaginationProps = {
  label: string;
  page: number;
  totalPage: number;
  // misal "25 records"
  summary: string;
  isFetching: boolean;
  onPageChange: (page: number) => void;
};

// pagination server-side: tombol hanya mengubah nomor halaman, data diambil ulang dari BE
export default function Pagination({ label, page, totalPage, summary, isFetching, onPageChange }: PaginationProps) {
  const lastPage = Math.max(totalPage, 1);

  return (
    <nav aria-label={label} className="flex flex-col items-center gap-3 text-sm text-ink-muted sm:flex-row sm:justify-between">
      <p>{summary}</p>
      <div className="join">
        <button type="button" className="btn join-item sm:btn-sm" disabled={page <= 1 || isFetching} onClick={() => onPageChange(page - 1)}>
          Previous
        </button>
        <span className="btn join-item pointer-events-none sm:btn-sm" aria-current="page">
          Page {page} of {lastPage}
        </span>
        <button type="button" className="btn join-item sm:btn-sm" disabled={page >= lastPage || isFetching} onClick={() => onPageChange(page + 1)}>
          Next
        </button>
      </div>
    </nav>
  );
}
