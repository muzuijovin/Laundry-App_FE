'use client';

import { useAuthStore } from '@/stores/auth.store';
import { capitalize } from '@/utils/capitalize';
import { FaUserTie } from 'react-icons/fa6';
import { IoMdNotificationsOutline } from 'react-icons/io';

export default function AdminNavbar() {
  const { fullName, role } = useAuthStore();

  return (
    <>
      <nav className="navbar w-full bg-base-300 flex justify-between pr-8 top-0 sticky z-50">
        <label
          htmlFor="my-drawer-4"
          aria-label="open sidebar"
          className="btn btn-square btn-ghost drawer-button"
        >
          {/* Sidebar toggle icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeWidth="2"
            fill="none"
            stroke="currentColor"
            className="my-1.5 inline-block size-4"
          >
            <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path>
            <path d="M9 4v16"></path>
            <path d="M14 10l2 2l-2 2"></path>
          </svg>
        </label>
        <div className="flex items-center gap-8 w-fit">
          <IoMdNotificationsOutline className="text-xl" />
          <div className="flex items-center gap-3">
            <div>
              <h2 className="text-sm font-semibold">{fullName}</h2>
              <label className="text-sm">{capitalize(role)}</label>
            </div>
            <FaUserTie className="text-2xl" />
          </div>
        </div>
      </nav>
    </>
  );
}
