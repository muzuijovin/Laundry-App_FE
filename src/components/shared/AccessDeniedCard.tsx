type AccessDeniedCardProps = {
  title: string;
  message: string;
  onBack: () => void;
};

function LockIcon() {
  return (
    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-50">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-primary"
      >
        <rect x="4" y="11" width="16" height="10" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </svg>
    </div>
  );
}

const glowClass =
  "pointer-events-none absolute left-1/2 top-1/2 h-105 w-130 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-200/40 blur-[100px]";
const cardClass =
  "relative z-10 w-full max-w-92 rounded-xl border border-line bg-white p-6 text-center shadow-[0_4px_12px_-4px_rgba(15,23,42,0.16)]";
const buttonClass =
  "mt-6 h-11 w-full rounded-lg bg-primary text-sm font-semibold text-primary-content transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:ring-offset-2";

export default function AccessDeniedCard({ title, message, onBack }: AccessDeniedCardProps) {
  return (
    <main className="relative flex min-h-[calc(100vh-80px)] items-center justify-center overflow-hidden bg-page px-5 py-10">
      <div aria-hidden="true" className={glowClass} />
      <section className={cardClass}>
        <LockIcon />
        <h1 className="text-xl font-semibold leading-7 tracking-[-0.4px] text-ink">{title}</h1>
        <p className="mt-2 text-xs leading-5 text-ink-muted">{message}</p>
        <button type="button" onClick={onBack} className={buttonClass}>
          Back to Home
        </button>
      </section>
    </main>
  );
}
