import { MdCheckCircleOutline, MdErrorOutline, MdInfoOutline } from "react-icons/md";

const TONES = {
  info: { Icon: MdInfoOutline, className: "bg-accent-soft text-accent-text" },
  success: { Icon: MdCheckCircleOutline, className: "bg-success-soft text-success-text" },
  error: { Icon: MdErrorOutline, className: "bg-danger-soft text-danger-text" },
};

type NoticeProps = { tone: keyof typeof TONES; children: React.ReactNode };

// pesan singkat di dalam halaman (info / berhasil / gagal)
export default function Notice({ tone, children }: NoticeProps) {
  const { Icon, className } = TONES[tone];

  return (
    <div role={tone === "error" ? "alert" : "status"} className={`flex gap-3 rounded-box px-4 py-3 text-sm ${className}`}>
      <Icon aria-hidden="true" className="h-5 w-5 shrink-0" />
      <div>{children}</div>
    </div>
  );
}
