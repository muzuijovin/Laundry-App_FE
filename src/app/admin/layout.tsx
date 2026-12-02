import AdminSidebar from '@/features/admin/components/sidebar';
import { Geist } from 'next/font/google';
import { ToastContainer } from 'react-toastify';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminSidebar>
      <div className={`${geistSans.className} bg-white min-h-screen md:p-5`}>
        {children}
        <ToastContainer />
      </div>
    </AdminSidebar>
  );
}
