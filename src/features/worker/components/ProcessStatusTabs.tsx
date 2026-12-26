import type { IconType } from "react-icons";
import { MdCheckCircleOutline, MdOutlineEditNote, MdWarningAmber } from "react-icons/md";

export type ProcessStage = "COUNT" | "MISMATCH" | "DONE";

const STAGES: { stage: ProcessStage; label: string; Icon: IconType; activeClass: string }[] = [
  { stage: "COUNT", label: "Count", Icon: MdOutlineEditNote, activeClass: "text-accent-text" },
  { stage: "MISMATCH", label: "Mismatch", Icon: MdWarningAmber, activeClass: "text-danger-text" },
  { stage: "DONE", label: "Done", Icon: MdCheckCircleOutline, activeClass: "text-success-text" },
];

// penanda tahap proses (bukan tombol): hitung ulang -> jumlah tidak cocok -> selesai
export default function ProcessStatusTabs({ active }: { active: ProcessStage }) {
  return (
    <ol aria-label="Process stage" className="grid grid-cols-3 gap-1 rounded-box bg-surface-muted p-1 text-xs font-semibold">
      {STAGES.map(({ stage, label, Icon, activeClass }) => {
        const isActive = stage === active;
        return (
          <li key={stage} aria-current={isActive ? "step" : undefined} className={`flex min-h-10 items-center justify-center gap-1.5 rounded-box ${isActive ? `bg-white shadow-sm ${activeClass}` : "text-ink-muted"}`}>
            <Icon aria-hidden="true" className="h-4 w-4" /> {label}
          </li>
        );
      })}
    </ol>
  );
}
