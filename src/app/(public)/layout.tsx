import CustomerShell from '@/features/customer/components/CustomerShell';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return <CustomerShell>{children}</CustomerShell>;
}