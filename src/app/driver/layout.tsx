import DriverShell from "@/features/driver/components/DriverShell";

export default function DriverLayout({ children }: { children: React.ReactNode }) {
  return <DriverShell>{children}</DriverShell>;
}
