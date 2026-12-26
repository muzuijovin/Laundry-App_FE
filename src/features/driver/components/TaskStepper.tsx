import { MdCheck } from "react-icons/md";
import { TASK_STEPS } from "../constants/task-flow";
import type { DriverTaskType } from "../types/driver.types";

type TaskStepperProps = { type: DriverTaskType; status: string };

// progres tugas aktif, langkahnya beda antara pickup & delivery
export default function TaskStepper({ type, status }: TaskStepperProps) {
  const steps = TASK_STEPS[type];
  const currentIndex = steps.findIndex((step) => step.status === status);

  return (
    <ol className="grid grid-cols-3 gap-2 rounded-box border border-line bg-white p-4 text-center text-xs shadow-sm">
      {steps.map((step, index) => {
        const isReached = index <= currentIndex;
        return (
          <li key={step.status} aria-current={index === currentIndex ? "step" : undefined} className="flex flex-col items-center gap-2">
            <span className={`flex h-8 w-8 items-center justify-center rounded-full font-bold ${isReached ? "bg-primary text-primary-content" : "bg-surface-sunken text-ink-muted"}`}>
              {index < currentIndex ? <MdCheck aria-hidden="true" className="h-5 w-5" /> : index + 1}
            </span>
            <span className={isReached ? "font-semibold text-accent-text" : "text-ink-muted"}>{step.label}</span>
          </li>
        );
      })}
    </ol>
  );
}
