import type { IconType } from "react-icons";
import { MdGavel, MdHourglassTop, MdOutlineEditNote } from "react-icons/md";

export type BypassStage = "FORM" | "WAITING" | "DECISION";

const STAGES: { stage: BypassStage; label: string; Icon: IconType }[] = [
  { stage: "FORM", label: "1. Form", Icon: MdOutlineEditNote },
  { stage: "WAITING", label: "2. Waiting", Icon: MdHourglassTop },
  { stage: "DECISION", label: "3. Decision", Icon: MdGavel },
];

// penanda tahap bypass (bukan tombol): isi form -> menunggu outlet admin -> disetujui / ditolak
export default function BypassStageTabs({ active }: { active: BypassStage }) {
  return (
    <ol aria-label="Bypass stage" className="grid grid-cols-3 gap-1 rounded-box bg-surface-muted p-1 text-xs font-semibold">
      {STAGES.map(({ stage, label, Icon }) => {
        const isActive = stage === active;
        return (
          <li key={stage} aria-current={isActive ? "step" : undefined} className={`flex min-h-10 items-center justify-center gap-1.5 rounded-box ${isActive ? "bg-white text-accent-text shadow-sm" : "text-ink-muted"}`}>
            <Icon aria-hidden="true" className="h-4 w-4" /> {label}
          </li>
        );
      })}
    </ol>
  );
}
