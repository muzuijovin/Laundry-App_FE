import AdminSidebar from '@/features/admin/components/sidebar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminSidebar>
      <div className="bg-white min-h-screen md:p-5">
        {children}
      </div>
    </AdminSidebar>
  );
}
