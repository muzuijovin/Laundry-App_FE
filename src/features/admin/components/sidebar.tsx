import { LuLayoutDashboard, LuStore } from 'react-icons/lu';
import { RiOrderPlayFill, RiGroupLine } from 'react-icons/ri';
import { IoGitPullRequestOutline } from 'react-icons/io5';
import { TiDocumentAdd } from 'react-icons/ti';
import { CgProfile } from 'react-icons/cg';
import { GrDocumentPerformance } from 'react-icons/gr';
import AdminNavbar from './navbar';

export default function AdminSidebar({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="drawer lg:drawer-open">
      <input
        id="my-drawer-4"
        type="checkbox"
        className="drawer-toggle inline"
      />
      <div className="drawer-content">
        <AdminNavbar />
        {children}
      </div>
      <div className="drawer-side is-drawer-close:overflow-visible">
        <label
          htmlFor="my-drawer-4"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <div className="flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-14 is-drawer-open:w-64">
          {/* Sidebar content here */}
          <div className="flex gap-1 items-center ml-4 my-3">
            <img
              src={'/brand-logo.svg'}
              alt="Brand Logo"
              height={50}
              width={30}
            />
            <h1 className="lg:text-sm font-semibold is-drawer-close:hidden line-clamp-1">
              Wishi Washy Admin
            </h1>
          </div>
          <ul className="menu w-full grow">
            <li>
              <button
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                data-tip="Dashboard"
              >
                <LuLayoutDashboard />
                <a href="/admin" className="is-drawer-close:hidden">
                  Dashboard
                </a>
              </button>
            </li>
            <li>
              <button
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                data-tip="Pesanan"
              >
                <RiOrderPlayFill />
                <a href="/admin/orders" className="is-drawer-close:hidden">
                  Pesanan
                </a>
              </button>
            </li>
            <li>
              <button
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                data-tip="Bypass Request"
              >
                <IoGitPullRequestOutline />
                <a
                  href="/admin/bypass-requests"
                  className="is-drawer-close:hidden line-clamp-1"
                >
                  Bypass Request
                </a>
              </button>
            </li>
            <li>
              <button
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                data-tip="Outlet"
              >
                <LuStore />
                <a href="/admin/outlets" className="is-drawer-close:hidden">
                  Outlet
                </a>
              </button>
            </li>
            <li>
              <button
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                data-tip="Karyawan"
              >
                <RiGroupLine />
                <a href="/admin/employees" className="is-drawer-close:hidden">
                  Karyawan
                </a>
              </button>
            </li>
            <li>
              <button
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                data-tip="Pengguna"
              >
                <CgProfile />
                <a href="/admin/users" className="is-drawer-close:hidden">
                  Pengguna
                </a>
              </button>
            </li>
            <li>
              <button
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                data-tip="Laporan Penjualan"
              >
                <TiDocumentAdd />
                <span className="is-drawer-close:hidden line-clamp-1">
                  Laporan Penjualan
                </span>
              </button>
            </li>
            <li>
              <button
                className="is-drawer-close:tooltip is-drawer-close:tooltip-right"
                data-tip="Laporan Performa"
              >
                <GrDocumentPerformance />
                <span className="is-drawer-close:hidden line-clamp-1">
                  Laporan Performa
                </span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
