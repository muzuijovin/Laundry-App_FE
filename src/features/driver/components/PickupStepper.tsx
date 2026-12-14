import { MdCheck } from "react-icons/md";

// urutan status order selama pickup (SCRUM-41)
const STEPS = [
  { status: "WAITING_FOR_PICKUP", label: "Order Taken" },
  { status: "ON_THE_WAY_TO_OUTLET", label: "On the Way to Outlet" },
  { status: "ARRIVED_AT_OUTLET", label: "Arrived at Outlet" },
];

export default function PickupStepper({ status }: { status: string }) {
  const currentIndex = STEPS.findIndex((step) => step.status === status);

  return (
    <ol className="grid grid-cols-3 gap-2 rounded-box border border-line bg-white p-4 text-center text-xs shadow-sm">
      {STEPS.map((step, index) => {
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
