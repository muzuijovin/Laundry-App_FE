import WorkerShell from "@/features/worker/components/WorkerShell";

export default function WorkerLayout({ children }: { children: React.ReactNode }) {
  return <WorkerShell>{children}</WorkerShell>;
}
