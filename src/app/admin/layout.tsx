import AdminSidebar from '@/features/admin/components/sidebar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminSidebar>
<<<<<<< HEAD
      <div className="bg-white min-h-screen md:p-5">{children}</div>
=======
      <div className="bg-white min-h-screen md:p-5">
        {children}
      </div>
>>>>>>> 9a9127c2e0d107088a0a3a79d9c38a8a1204ad56
    </AdminSidebar>
  );
}