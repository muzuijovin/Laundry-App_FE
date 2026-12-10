import AdminSidebar from '@/features/admin/components/sidebar';
import { ToastContainer } from 'react-toastify';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminSidebar>
      <div className="bg-white min-h-screen md:p-5">
        {children}
        <ToastContainer />
      </div>
    </AdminSidebar>
  );
}
